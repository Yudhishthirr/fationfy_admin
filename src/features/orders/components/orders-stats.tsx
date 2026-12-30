
import {
  ShoppingBag,
  Clock3,
  CheckCircle2,
  XCircle,
} from "lucide-react";

const stats = [
  {
    title: "Total orders",
    value: "1,248",
    subtitle: "+12.8% from last month",
    icon: ShoppingBag,
  },
  {
    title: "Pending orders",
    value: "24",
    subtitle: "Needs your attention",
    icon: Clock3,
  },
  {
    title: "Completed",
    value: "836",
    subtitle: "Successfully delivered",
    icon: CheckCircle2,
  },
  {
    title: "Cancelled",
    value: "56",
    subtitle: "4.5% cancellation rate",
    icon: XCircle,
  },
];

export function OrdersStats() {
  return (
    <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="rounded-xl border border-[#E5E7E0] bg-white p-4"
          >
            <div className="flex items-center justify-between">
              <p className="text-xs text-neutral-500">
                {stat.title}
              </p>
              <Icon size={17} className="text-neutral-400" />
            </div>

            <h3 className="mt-3 text-2xl font-bold tracking-tight text-[#171717]">
              {stat.value}
            </h3>

            <p className="mt-2 text-[10px] text-neutral-400">
              {stat.subtitle}
            </p>
          </div>
        );
      })}
    </div>
  );
}
