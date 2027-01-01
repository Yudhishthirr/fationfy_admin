
import {
  ShoppingBag,
  Clock3,
  CheckCircle2,
  XCircle,
} from "lucide-react";

import type { OrderStats } from "../types/order.types";

interface OrdersStatsProps {
  stats?: OrderStats;
  isLoading?: boolean;
}

export function OrdersStats({
  stats,
  isLoading = false,
}: OrdersStatsProps) {
  const items = [
    {
      title: "Total orders",
      value: stats?.totalOrders ?? 0,
      subtitle: "All store orders",
      icon: ShoppingBag,
    },
    {
      title: "Pending orders",
      value: stats?.pendingOrders ?? 0,
      subtitle: "Needs your attention",
      icon: Clock3,
    },
    {
      title: "Completed",
      value: stats?.deliveredOrders ?? 0,
      subtitle: "Successfully delivered",
      icon: CheckCircle2,
    },
    {
      title: "Cancelled",
      value: stats?.cancelledOrders ?? 0,
      subtitle: "Cancelled orders",
      icon: XCircle,
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="rounded-xl border border-[#E5E7E0] bg-white p-4"
          >
            <div className="flex items-center justify-between">
              <p className="text-xs text-neutral-500">
                {item.title}
              </p>

              <Icon size={17} className="text-neutral-400" />
            </div>

            <h3 className="mt-3 text-2xl font-bold tracking-tight text-[#171717]">
              {isLoading ? "—" : item.value.toLocaleString("en-IN")}
            </h3>

            <p className="mt-2 text-[10px] text-neutral-400">
              {item.subtitle}
            </p>
          </div>
        );
      })}
    </div>
  );
}
