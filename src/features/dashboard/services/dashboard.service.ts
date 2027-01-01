
import { createClient } from "@/lib/supabase/client";
import type {
  DashboardData,
  DashboardStats,
  RevenuePoint,
  OrderStatusData,
  RecentOrder,
  TopProduct,
  RecentActivity,
} from "../types/dashboard.types";

const LOW_STOCK_LIMIT = 10;
const CRITICAL_STOCK_LIMIT = 5;

export async function getDashboardData(): Promise<DashboardData> {
  const supabase = createClient();

  const now = new Date();
  const thirtyDaysAgo = new Date(now);
  thirtyDaysAgo.setDate(now.getDate() - 29);
  thirtyDaysAgo.setHours(0, 0, 0, 0);

  const startDate = thirtyDaysAgo.toISOString();

  const [
    revenueResult,
    ordersResult,
    productsCountResult,
    productsStockResult,
    customersCountResult,
    recentCustomersResult,
  ] = await Promise.all([
    supabase
      .from("orders")
      .select("id, total, created_at")
      .eq("payment_status", "paid")
      .gte("created_at", startDate)
      .order("created_at", { ascending: true }),

    supabase
      .from("orders")
      .select("id, order_number, user_id, total, status, created_at")
      .gte("created_at", startDate)
      .order("created_at", { ascending: false }),

    supabase
      .from("products")
      .select("id", { count: "exact", head: true }),

    supabase
      .from("products")
      .select("id, stock_quantity"),

    supabase
      .from("profiles")
      .select("id", { count: "exact", head: true })
      .eq("role", "customer"),

    supabase
      .from("profiles")
      .select("id, full_name, username, created_at")
      .eq("role", "customer")
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  const results = [
    revenueResult,
    ordersResult,
    productsCountResult,
    productsStockResult,
    customersCountResult,
    recentCustomersResult,
  ];

  for (const result of results) {
    if (result.error) throw result.error;
  }

  const revenueOrders = revenueResult.data ?? [];
  const orders = ordersResult.data ?? [];
  const products = productsStockResult.data ?? [];
  const customers = recentCustomersResult.data ?? [];

  // Revenue statistics
  const totalRevenue = revenueOrders.reduce(
    (sum, order) => sum + Number(order.total || 0),
    0
  );

  // Inventory statistics
  const lowStockProducts = products.filter(
    (product) => Number(product.stock_quantity) <= LOW_STOCK_LIMIT
  ).length;

  const criticalStockProducts = products.filter(
    (product) => Number(product.stock_quantity) <= CRITICAL_STOCK_LIMIT
  ).length;

  // Order statistics
  const pendingOrders = orders.filter(
    (order) => order.status === "pending"
  ).length;

  const statusMap = new Map<string, number>();

  orders.forEach((order) => {
    statusMap.set(
      order.status,
      (statusMap.get(order.status) ?? 0) + 1
    );
  });

  const orderStatuses: OrderStatusData[] = Array.from(
    statusMap,
    ([status, count]) => ({ status, count })
  );

  // Revenue grouped by date
  const revenueMap = new Map<string, RevenuePoint>();

  for (let i = 0; i < 30; i++) {
    const date = new Date(thirtyDaysAgo);
    date.setDate(thirtyDaysAgo.getDate() + i);

    const key = date.toISOString().slice(0, 10);

    revenueMap.set(key, {
      date: key,
      revenue: 0,
      orders: 0,
    });
  }

  revenueOrders.forEach((order) => {
    if (!order.created_at) return;

    const key = order.created_at.slice(0, 10);
    const point = revenueMap.get(key);

    if (point) {
      point.revenue += Number(order.total || 0);
      point.orders += 1;
    }
  });

  const revenue: RevenuePoint[] = Array.from(revenueMap.values());

  // Customer names for recent orders
  const userIds = [
    ...new Set(orders.slice(0, 5).map((order) => order.user_id)),
  ];

  const { data: customerProfiles, error: customerProfilesError } =
    userIds.length > 0
      ? await supabase
          .from("profiles")
          .select("id, full_name, username")
          .in("id", userIds)
      : { data: [], error: null };

  if (customerProfilesError) throw customerProfilesError;

  const customerNameMap = new Map(
    (customerProfiles ?? []).map((profile) => [
      profile.id,
      profile.full_name || profile.username || "Customer",
    ])
  );

  const recentOrders: RecentOrder[] = orders.slice(0, 5).map((order) => ({
    id: order.id,
    order_number: order.order_number || order.id.slice(0, 8),
    customer_name: customerNameMap.get(order.user_id) || "Customer",
    total: Number(order.total || 0),
    status: order.status,
    created_at: order.created_at,
  }));

  // Top products from order items in the last 30 days
  const orderIds = orders.map((order) => order.id);

  let topProducts: TopProduct[] = [];

  if (orderIds.length > 0) {
    const { data: orderItems, error: itemsError } = await supabase
      .from("order_items")
      .select("product_name, quantity, price")
      .in("order_id", orderIds);

    if (itemsError) throw itemsError;

    const productMap = new Map<string, TopProduct>();

    (orderItems ?? []).forEach((item) => {
      const name = item.product_name;
      const existing = productMap.get(name) ?? {
        product_name: name,
        quantity: 0,
        revenue: 0,
      };

      existing.quantity += Number(item.quantity || 0);
      existing.revenue +=
        Number(item.price || 0) * Number(item.quantity || 0);

      productMap.set(name, existing);
    });

    topProducts = Array.from(productMap.values())
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, 5);
  }

  // Recent activity
  const orderActivities: RecentActivity[] = orders
    .slice(0, 5)
    .map((order) => ({
      id: `order-${order.id}`,
      title: "New order received",
      description: `Order ${order.order_number || order.id.slice(0, 8)}`,
      created_at: order.created_at,
      type: "order",
    }));

  const customerActivities: RecentActivity[] = customers.map(
    (customer) => ({
      id: `customer-${customer.id}`,
      title: "New customer registered",
      description:
        customer.full_name || customer.username || "New customer",
      created_at: customer.created_at,
      type: "customer",
    })
  );

  const recentActivity = [...orderActivities, ...customerActivities]
    .sort(
      (a, b) =>
        new Date(b.created_at ?? 0).getTime() -
        new Date(a.created_at ?? 0).getTime()
    )
    .slice(0, 6);

  const stats: DashboardStats = {
    totalRevenue,
    totalOrders: orders.length,
    totalProducts: productsCountResult.count ?? 0,
    totalCustomers: customersCountResult.count ?? 0,
    pendingOrders,
    lowStockProducts,
    criticalStockProducts,
  };

  return {
    stats,
    revenue,
    orderStatuses,
    recentOrders,
    topProducts,
    recentActivity,
  };
}
