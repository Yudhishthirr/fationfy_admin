
import {
  IndianRupee,
  ShoppingBag,
  Users,
  ChartNoAxesCombined,
  TrendingUp,
  TrendingDown,
} from "lucide-react";

import type { AnalyticsStat } from "../types/analytics.types";

interface Props {
  stats: AnalyticsStat[];
}

const icons = [
  IndianRupee,
  ShoppingBag,
  Users,
  ChartNoAxesCombined,
];

export function AnalyticsStats({ stats }: Props) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat, index) => {
        const Icon = icons[index];
        const TrendIcon =
          stat.trend === "up" ? TrendingUp : TrendingDown;

        return (
          <div
            key={stat.title}
            className="rounded-xl border bg-card p-5"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                {stat.title}
              </p>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </div>

            <p className="mt-3 text-2xl font-semibold">
              {stat.value}
            </p>

            <div className="mt-2 flex items-center gap-1.5">
              <TrendIcon
                className={`h-3.5 w-3.5 ${
                  stat.trend === "up"
                    ? "text-green-500"
                    : "text-red-500"
                }`}
              />

              <span
                className={`text-xs font-medium ${
                  stat.trend === "up"
                    ? "text-green-500"
                    : "text-red-500"
                }`}
              >
                {stat.change}
              </span>

              <span className="text-xs text-muted-foreground">
                {stat.description}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
