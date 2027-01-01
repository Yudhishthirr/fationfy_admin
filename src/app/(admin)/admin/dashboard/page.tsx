
"use client";

import { DashboardHeader } from "@/features/dashboard/components/dashboard-header";
import { DashboardStatsCards } from "@/features/dashboard/components/dashboard-stats";
import { RevenueOverview } from "@/features/dashboard/components/revenue-overview";
import { OrderStatus } from "@/features/dashboard/components/order-status";
import { RecentOrders } from "@/features/dashboard/components/recent-orders";
import { TopProducts } from "@/features/dashboard/components/top-products";
import { RecentActivityFeed } from "@/features/dashboard/components/recent-activity";

import { useDashboard } from "@/features/dashboard/hooks/use-dashboard";

export default function DashboardPage() {
  const { data, isLoading, isError, error, refetch } = useDashboard();

  if (isLoading) {
    return (
      <div className="space-y-6">
        <DashboardHeader />

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-28 animate-pulse rounded-xl border bg-white"
            />
          ))}
        </div>

        <div className="grid gap-4 xl:grid-cols-[1.6fr_1fr]">
          <div className="h-[300px] animate-pulse rounded-xl border bg-white" />
          <div className="h-[300px] animate-pulse rounded-xl border bg-white" />
        </div>
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="space-y-6">
        <DashboardHeader />

        <div className="rounded-xl border border-red-200 bg-white p-8 text-center">
          <h2 className="font-semibold">Unable to load dashboard</h2>

          <p className="mt-2 text-sm text-muted-foreground">
            {error instanceof Error
              ? error.message
              : "Something went wrong while fetching dashboard data."}
          </p>

          <button
            onClick={() => refetch()}
            className="mt-4 rounded-lg bg-[#A3FF12] px-4 py-2 text-sm font-semibold text-neutral-900 hover:bg-[#91E600]"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <DashboardHeader />

      {/* Statistics */}
      <DashboardStatsCards stats={data.stats} />

      {/* Analytics */}
      <div className="grid gap-4 xl:grid-cols-[1.6fr_1fr]">
        <RevenueOverview data={data.revenue} />
        <OrderStatus data={data.orderStatuses} />
      </div>

      {/* Lower sections */}
      <div className="grid gap-4 xl:grid-cols-[1.6fr_1fr]">
        <RecentOrders orders={data.recentOrders} />

        <div className="space-y-4">
          <TopProducts products={data.topProducts} />
          <RecentActivityFeed activities={data.recentActivity} />
        </div>
      </div>
    </div>
  );
}
