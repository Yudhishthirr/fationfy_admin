
export type OrderStatus =
  | "Pending"
  | "Confirmed"
  | "Processing"
  | "Shipped"
  | "Delivered"
  | "Cancelled";

export type PaymentStatus =
  | "Paid"
  | "Pending"
  | "Failed"
  | "Refunded";

export interface Order {
  id: string;
  customer: string;
  email: string;
  initials: string;
  date: string;
  items: number;
  total: number;
  paymentMethod: "UPI" | "Card" | "COD";
  paymentStatus: PaymentStatus;
  status: OrderStatus;
}

export interface OrderStat {
  title: string;
  value: string;
  subtitle: string;
}
