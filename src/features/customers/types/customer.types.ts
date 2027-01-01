
export interface Customer {
  id: string;
  full_name: string | null;
  username: string | null;
  avatar_url: string | null;
  phone: string | null;
  bio: string | null;
  created_at: string | null;
  updated_at: string | null;
  phonenumber: string | null;
  address: string | null;
  city: string | null;
  state: string | null;
  pincode: string | null;
  role: "customer" | "admin";
  is_blocked: boolean;
}

export interface CustomerFilters {
  search?: string;
  city?: string;
  state?: string;
  page?: number;
  limit?: number;
}

export interface PaginatedCustomers {
  customers: Customer[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface CustomerStats {
  totalCustomers: number;
  newCustomersThisMonth: number;
}

export type UpdateCustomerInput = Partial<
  Omit<Customer, "id" | "created_at" | "updated_at">
>;


export interface CustomerOrderItem {
  id: string;
  order_id: string;
  product_id: string | null;
  product_name: string;
  product_image: string | null;
  price: number;
  quantity: number;
  size: string | null;
  created_at: string | null;
}

export interface CustomerOrder {
  id: string;
  order_number: string;
  user_id: string;
  status:
    | "pending"
    | "confirmed"
    | "processing"
    | "shipped"
    | "delivered"
    | "cancelled";
  payment_method: "card" | "upi" | "cod";
  payment_status:
    | "pending"
    | "paid"
    | "failed"
    | "refunded";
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
  created_at: string | null;
  updated_at: string | null;
  order_items: CustomerOrderItem[];
}

export interface CustomerOrderStats {
  totalOrders: number;
  totalSpent: number;
  pendingOrders: number;
  completedOrders: number;
}
