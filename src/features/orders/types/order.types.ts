// types/order.types.ts

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export type PaymentMethod = "card" | "upi" | "cod";

export type PaymentStatus =
  | "pending"
  | "paid"
  | "failed"
  | "refunded";

export interface OrderItem {
  id: string;
  orderId: string;
  productId: string | null;
  productName: string;
  productImage: string | null;
  price: number;
  quantity: number;
  size: string | null;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;

  status: OrderStatus;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;

  subtotal: number;
  shippingFee: number;
  tax: number;
  total: number;

  deliveryName: string;
  deliveryPhone: string;
  deliveryAddress: string;
  deliveryCity: string;
  deliveryState: string;
  deliveryPincode: string;

  createdAt: string;
  updatedAt: string;

  items: OrderItem[];
}

export interface OrderFilters {
  page?: number;
  pageSize?: number;
  search?: string;
  status?: OrderStatus | "all";
  paymentStatus?: PaymentStatus | "all";
}

export interface PaginatedOrders {
  orders: Order[];
  total: number;
  totalPages: number;
  page: number;
  pageSize: number;
}

export interface UpdateOrderInput {
  id: string;
  status?: OrderStatus;
  paymentStatus?: PaymentStatus;
}

export interface OrderStats {
  totalOrders: number;
  pendingOrders: number;
  deliveredOrders: number;
  cancelledOrders: number;
}