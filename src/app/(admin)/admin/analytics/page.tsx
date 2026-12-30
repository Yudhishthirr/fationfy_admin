
import { AnalyticsHeader } from "@/features/analytics/components/analytics-header";
import { AnalyticsStats } from "@/features/analytics/components/analytics-stats";
import { RevenueChart } from "@/features/analytics/components/revenue-chart";
import { CustomerGrowth } from "@/features/analytics/components/customer-growth";
import { OrderStatusChart } from "@/features/analytics/components/order-status-chart";
import { TopProducts } from "@/features/analytics/components/top-products";

import {
  analyticsStats,
  revenueData,
  topProducts,
  customerGrowthData,
  orderStatusData,
} from "@/features/analytics/data/analytics.data";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <AnalyticsHeader />

      <AnalyticsStats stats={analyticsStats} />

      <RevenueChart data={revenueData} />

      <div className="grid gap-6 xl:grid-cols-2">
        <CustomerGrowth data={customerGrowthData} />

        <OrderStatusChart data={orderStatusData} />
      </div>

      <TopProducts products={topProducts} />
    </div>
  );
}
