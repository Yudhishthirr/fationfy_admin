
import { createClient } from "@/lib/supabase/client";

import type {
  Customer,
  CustomerFilters,
  CustomerStats,
  PaginatedCustomers,
  UpdateCustomerInput,
  CustomerOrder,
  CustomerOrderStats,
} from "../types/customer.types";

// Get customers with search and pagination
export async function getCustomers(
  filters: CustomerFilters = {}
): Promise<PaginatedCustomers> {
  const supabase = createClient();

  const page = filters.page ?? 1;
  const limit = filters.limit ?? 10;
  const from = (page - 1) * limit;
  const to = from + limit - 1;

  let query = supabase
    .from("profiles")
    .select("*", { count: "exact" })
    .eq("role", "customer");

  if (filters.search?.trim()) {
    const search = filters.search.trim().replace(/[%_,]/g, " ");

    query = query.or(
      `full_name.ilike.%${search}%,username.ilike.%${search}%,phone.ilike.%${search}%,phonenumber.ilike.%${search}%`
    );
  }

  if (filters.city) {
    query = query.eq("city", filters.city);
  }

  if (filters.state) {
    query = query.eq("state", filters.state);
  }

  const { data, error, count } = await query
    .order("created_at", { ascending: false })
    .range(from, to);

  if (error) throw error;

  const total = count ?? 0;

  return {
    customers: (data ?? []) as Customer[],
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  };
}

// Get single customer
export async function getCustomerById(
  customerId: string
): Promise<Customer> {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", customerId)
    .eq("role", "customer")
    .single();

  if (error) throw error;

  return data as Customer;
}

// Get customer dashboard statistics
export async function getCustomerStats(): Promise<CustomerStats> {
  const supabase = createClient();

  const now = new Date();

  const startOfMonth = new Date(
    now.getFullYear(),
    now.getMonth(),
    1
  ).toISOString();

  const [totalResult, newResult] = await Promise.all([
    supabase
      .from("profiles")
      .select("*", { count: "exact", head: true })
      .eq("role", "customer"),

    supabase
      .from("profiles")
      .select("*", { count: "exact", head: true })
      .eq("role", "customer")
      .gte("created_at", startOfMonth),
  ]);

  if (totalResult.error) throw totalResult.error;
  if (newResult.error) throw newResult.error;

  return {
    totalCustomers: totalResult.count ?? 0,
    newCustomersThisMonth: newResult.count ?? 0,
  };
}

export async function updateCustomerBlockStatus(
  customerId: string,
  isBlocked: boolean
) {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("profiles")
    .update({
      is_blocked: isBlocked,
      updated_at: new Date().toISOString(),
    })
    .eq("id", customerId)
    .eq("role", "customer")
    .select()
    .single();

  if (error) throw error;

  return data;
}

// Update customer profile
export async function updateCustomer(
  customerId: string,
  updates: UpdateCustomerInput
): Promise<Customer> {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("profiles")
    .update({
      ...updates,
      updated_at: new Date().toISOString(),
    })
    .eq("id", customerId)
    .eq("role", "customer")
    .select()
    .single();

  if (error) throw error;

  return data as Customer;
}

// Get customer orders with order items
export async function getCustomerOrders(
  customerId: string
): Promise<CustomerOrder[]> {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("orders")
    .select(`
      *,
      order_items (*)
    `)
    .eq("user_id", customerId)
    .order("created_at", { ascending: false });

  if (error) throw error;

  return (data ?? []).map((order) => ({
    ...order,
    subtotal: Number(order.subtotal),
    shipping_fee: Number(order.shipping_fee),
    tax: Number(order.tax),
    total: Number(order.total),

    order_items: (order.order_items ?? []).map((item) => ({
      ...item,
      price: Number(item.price),
    })),
  })) as CustomerOrder[];
}

// Get customer order statistics
export async function getCustomerOrderStats(
  customerId: string
): Promise<CustomerOrderStats> {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("orders")
    .select("total, status, payment_status")
    .eq("user_id", customerId);

  if (error) throw error;

  const orders = data ?? [];

  return {
    totalOrders: orders.length,

    totalSpent: orders
      .filter((order) => order.payment_status === "paid")
      .reduce(
        (sum, order) => sum + Number(order.total),
        0
      ),

    pendingOrders: orders.filter(
      (order) =>
        order.status === "pending" ||
        order.status === "confirmed" ||
        order.status === "processing"
    ).length,

    completedOrders: orders.filter(
      (order) => order.status === "delivered"
    ).length,
  };
}
