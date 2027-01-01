
export interface DashboardStats {
  totalRevenue: number;
  totalOrders: number;
  totalProducts: number;
  totalCustomers: number;
  pendingOrders: number;
  lowStockProducts: number;
  criticalStockProducts: number;
}

export interface RevenuePoint {
  date: string;
  revenue: number;
  orders: number;
}

export interface OrderStatusData {
  status: string;
  count: number;
}

export interface RecentOrder {
  id: string;
  order_number: string;
  customer_name: string;
  total: number;
  status: string;
  created_at: string | null;
}

export interface TopProduct {
  product_name: string;
  quantity: number;
  revenue: number;
}

export interface RecentActivity {
  id: string;
  title: string;
  description: string;
  created_at: string | null;
  type: "order" | "customer";
}

export interface DashboardData {
  stats: DashboardStats;
  revenue: RevenuePoint[];
  orderStatuses: OrderStatusData[];
  recentOrders: RecentOrder[];
  topProducts: TopProduct[];
  recentActivity: RecentActivity[];
}
