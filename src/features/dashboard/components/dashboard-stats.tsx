
import {
  TrendingUp,
  ShoppingBag,
  Package,
  Users,
  Clock3,
  AlertTriangle,
} from "lucide-react";

import type { DashboardStats } from "../types/dashboard.types";

interface Props {
  stats: DashboardStats;
}

export function DashboardStatsCards({ stats }: Props) {
  const items = [
    {
      title: "Total revenue",
      value: formatCurrency(stats.totalRevenue),
      icon: TrendingUp,
      warning: false,
    },
    {
      title: "Total orders",
      value: stats.totalOrders.toLocaleString("en-IN"),
      icon: ShoppingBag,
      warning: false,
    },
    {
      title: "Products",
      value: stats.totalProducts.toLocaleString("en-IN"),
      icon: Package,
      warning: false,
    },
    {
      title: "Customers",
      value: stats.totalCustomers.toLocaleString("en-IN"),
      icon: Users,
      warning: false,
    },
    {
      title: "Pending orders",
      value: stats.pendingOrders.toLocaleString("en-IN"),
      icon: Clock3,
      warning: stats.pendingOrders > 0,
    },
    {
      title: "Low stock",
      value: stats.lowStockProducts.toLocaleString("en-IN"),
      icon: AlertTriangle,
      warning: stats.lowStockProducts > 0,
      subtitle: `${stats.criticalStockProducts} critical`,
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="rounded-xl border border-[#E5E7E0] bg-white p-4"
          >
            <div className="mb-4 flex items-center justify-between gap-2">
              <p className="text-[11px] text-neutral-500">
                {item.title}
              </p>
              <Icon size={15} className="shrink-0 text-neutral-400" />
            </div>

            <h2 className="text-2xl font-bold tracking-tight">
              {item.value}
            </h2>

            {item.subtitle ? (
              <span className="mt-2 inline-flex rounded-full bg-red-50 px-2 py-1 text-[10px] font-medium text-red-700">
                {item.subtitle}
              </span>
            ) : (
              <span
                className={`mt-2 inline-flex rounded-full px-2 py-1 text-[10px] font-medium ${
                  item.warning
                    ? "bg-amber-50 text-amber-700"
                    : "bg-[#A3FF12]/20 text-neutral-800"
                }`}
              >
                {item.warning ? "Needs attention" : "Overview"}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}
