
export interface AnalyticsStat {
  title: string;
  value: string;
  change: string;
  trend: "up" | "down";
  description: string;
}

export interface RevenueData {
  month: string;
  revenue: number;
  orders: number;
}

export interface TopProduct {
  id: string;
  name: string;
  category: string;
  sales: number;
  revenue: number;
}

export interface CustomerGrowthData {
  month: string;
  customers: number;
}

export interface OrderStatusData {
  status: string;
  count: number;
  fill: string;
}
