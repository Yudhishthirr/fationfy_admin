// services/order.service.ts
import { createClient } from "@/lib/supabase/client";

const supabase = createClient();

import type {
  Order,
  OrderItem,
  OrderFilters,
  OrderStats,
  OrderStatus,
  PaymentStatus,
  PaginatedOrders,
  UpdateOrderInput,
} from "../types/order.types";

interface OrderRow {
  id: string;
  order_number: string;
  user_id: string;
  status: OrderStatus;
  payment_method: Order["paymentMethod"];
  payment_status: PaymentStatus;
  subtotal: number;
  shipping_fee: number;
  tax: number;
  total: number;
  delivery_name: string;
  delivery_phone: string;
  delivery_address: string;
  delivery_city: string;
  delivery_state: string;
  delivery_pincode: string;
  created_at: string;
  updated_at: string;
  order_items?: OrderItemRow[];
}

interface OrderItemRow {
  id: string;
  order_id: string;
  product_id: string | null;
  product_name: string;
  product_image: string | null;
  price: number;
  quantity: number;
  size: string | null;
}

const mapOrderItem = (row: OrderItemRow): OrderItem => ({
  id: row.id,
  orderId: row.order_id,
  productId: row.product_id,
  productName: row.product_name,
  productImage: row.product_image,
  price: Number(row.price),
  quantity: row.quantity,
  size: row.size,
});

const mapOrder = (row: OrderRow): Order => ({
  id: row.id,
  orderNumber: row.order_number,
  userId: row.user_id,

  status: row.status,
  paymentMethod: row.payment_method,
  paymentStatus: row.payment_status,

  subtotal: Number(row.subtotal),
  shippingFee: Number(row.shipping_fee),
  tax: Number(row.tax),
  total: Number(row.total),

  deliveryName: row.delivery_name,
  deliveryPhone: row.delivery_phone,
  deliveryAddress: row.delivery_address,
  deliveryCity: row.delivery_city,
  deliveryState: row.delivery_state,
  deliveryPincode: row.delivery_pincode,

  createdAt: row.created_at,
  updatedAt: row.updated_at,

  items: (row.order_items ?? []).map(mapOrderItem),
});

// Fetch paginated orders
export async function fetchOrders(
  filters: OrderFilters = {}
): Promise<PaginatedOrders> {
//   const supabase = getSupabaseClient();

  if (!supabase) {
    throw new Error("Supabase is not configured.");
  }

  const { data: authData } = await supabase.auth.getUser();

console.log("Current user:", authData.user?.id);
console.log("Order owner:", "21592c35-e069-4636-8fdb-4914c01d1e2e");

  const {
    page = 1,
    pageSize = 10,
    search,
    status,
    paymentStatus,
  } = filters;

  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  let query = supabase
    .from("orders")
    .select("*, order_items(*)", { count: "exact" });

  if (search?.trim()) {
    const term = search.trim();

    query = query.or(
      `order_number.ilike.%${term}%,delivery_name.ilike.%${term}%,delivery_phone.ilike.%${term}%`
    );
  }

  if (status && status !== "all") {
    query = query.eq("status", status);
  }

  if (paymentStatus && paymentStatus !== "all") {
    query = query.eq("payment_status", paymentStatus);
  }

  const { data, error, count } = await query
    .order("created_at", { ascending: false })
    .range(from, to);

  if (error) throw error;

  const total = count ?? 0;
  console.log("total orders", total, "page", page, "pageSize", pageSize);
  return {
    orders: (data ?? []).map((row: OrderRow) => mapOrder(row)),
    total,
    totalPages: Math.ceil(total / pageSize),
    page,
    pageSize,
  };
}

// Fetch single order
export async function fetchOrder(orderId: string): Promise<Order> {
//   const supabase = getSupabaseClient();

  if (!supabase) {
    throw new Error("Supabase is not configured.");
  }

  const { data, error } = await supabase
    .from("orders")
    .select("*, order_items(*)")
    .eq("id", orderId)
    .single();

  if (error) throw error;

  return mapOrder(data as OrderRow);
}

// Update order status / payment status
export async function updateOrder(
  input: UpdateOrderInput
): Promise<Order> {
//   const supabase = getSupabaseClient();

  if (!supabase) {
    throw new Error("Supabase is not configured.");
  }

  const { id, ...updates } = input;

  const updateData: Record<string, string> = {
    updated_at: new Date().toISOString(),
  };

  if (updates.status) {
    updateData.status = updates.status;
  }

  if (updates.paymentStatus) {
    updateData.payment_status = updates.paymentStatus;
  }

  const { data, error } = await supabase
    .from("orders")
    .update(updateData)
    .eq("id", id)
    .select("*, order_items(*)")
    .single();

  if (error) throw error;

  return mapOrder(data as OrderRow);
}

// Fetch order statistics
export async function fetchOrderStats(): Promise<OrderStats> {
//   const supabase = getSupabaseClient();

  if (!supabase) {
    throw new Error("Supabase is not configured.");
  }

  const [
    totalResult,
    pendingResult,
    deliveredResult,
    cancelledResult,
  ] = await Promise.all([
    supabase.from("orders").select("*", { count: "exact", head: true }),

    supabase
      .from("orders")
      .select("*", { count: "exact", head: true })
      .eq("status", "pending"),

    supabase
      .from("orders")
      .select("*", { count: "exact", head: true })
      .eq("status", "delivered"),

    supabase
      .from("orders")
      .select("*", { count: "exact", head: true })
      .eq("status", "cancelled"),
  ]);

  const error =
    totalResult.error ??
    pendingResult.error ??
    deliveredResult.error ??
    cancelledResult.error;

  if (error) throw error;

  return {
    totalOrders: totalResult.count ?? 0,
    pendingOrders: pendingResult.count ?? 0,
    deliveredOrders: deliveredResult.count ?? 0,
    cancelledOrders: cancelledResult.count ?? 0,
  };
}