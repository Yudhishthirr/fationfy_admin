
import type {
  AnalyticsStat,
  RevenueData,
  TopProduct,
  CustomerGrowthData,
  OrderStatusData,
} from "../types/analytics.types";

export const analyticsStats: AnalyticsStat[] = [
  {
    title: "Total Revenue",
    value: "₹8,45,600",
    change: "+12.8%",
    trend: "up",
    description: "Compared to last month",
  },
  {
    title: "Total Orders",
    value: "1,248",
    change: "+8.2%",
    trend: "up",
    description: "Compared to last month",
  },
  {
    title: "Total Customers",
    value: "986",
    change: "+15.3%",
    trend: "up",
    description: "Compared to last month",
  },
  {
    title: "Average Order Value",
    value: "₹677",
    change: "-2.4%",
    trend: "down",
    description: "Compared to last month",
  },
];

export const revenueData: RevenueData[] = [
  { month: "Jan", revenue: 42000, orders: 82 },
  { month: "Feb", revenue: 55000, orders: 105 },
  { month: "Mar", revenue: 48000, orders: 94 },
  { month: "Apr", revenue: 72000, orders: 138 },
  { month: "May", revenue: 65000, orders: 121 },
  { month: "Jun", revenue: 85000, orders: 165 },
  { month: "Jul", revenue: 78000, orders: 149 },
  { month: "Aug", revenue: 95000, orders: 183 },
  { month: "Sep", revenue: 88000, orders: 172 },
  { month: "Oct", revenue: 110000, orders: 205 },
  { month: "Nov", revenue: 125000, orders: 230 },
  { month: "Dec", revenue: 140600, orders: 260 },
];

export const topProducts: TopProduct[] = [
  {
    id: "PRD-001",
    name: "Oversized Black T-Shirt",
    category: "T-Shirts",
    sales: 245,
    revenue: 122500,
  },
  {
    id: "PRD-002",
    name: "Classic White Hoodie",
    category: "Hoodies",
    sales: 186,
    revenue: 111600,
  },
  {
    id: "PRD-003",
    name: "Relaxed Fit Jeans",
    category: "Jeans",
    sales: 154,
    revenue: 107800,
  },
  {
    id: "PRD-004",
    name: "Minimal Streetwear Cap",
    category: "Accessories",
    sales: 132,
    revenue: 39600,
  },
  {
    id: "PRD-005",
    name: "Graphic Print Sweatshirt",
    category: "Sweatshirts",
    sales: 98,
    revenue: 68600,
  },
];

export const customerGrowthData: CustomerGrowthData[] = [
  { month: "Jan", customers: 120 },
  { month: "Feb", customers: 180 },
  { month: "Mar", customers: 155 },
  { month: "Apr", customers: 230 },
  { month: "May", customers: 280 },
  { month: "Jun", customers: 320 },
  { month: "Jul", customers: 290 },
  { month: "Aug", customers: 390 },
  { month: "Sep", customers: 430 },
  { month: "Oct", customers: 480 },
  { month: "Nov", customers: 520 },
  { month: "Dec", customers: 610 },
];

export const orderStatusData: OrderStatusData[] = [
  {
    status: "Delivered",
    count: 720,
    fill: "#A3FF12",
  },
  {
    status: "Processing",
    count: 210,
    fill: "#3B82F6",
  },
  {
    status: "Pending",
    count: 180,
    fill: "#F59E0B",
  },
  {
    status: "Cancelled",
    count: 138,
    fill: "#EF4444",
  },
];
