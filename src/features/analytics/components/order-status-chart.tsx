
"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import type { OrderStatusData } from "../types/analytics.types";

interface Props {
  data: OrderStatusData[];
}

export function OrderStatusChart({ data }: Props) {
  const total = data.reduce(
    (sum, item) => sum + item.count,
    0
  );

  return (
    <div className="rounded-xl border bg-card p-5">
      <div>
        <h3 className="font-semibold">Order Status</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Breakdown of your store orders.
        </p>
      </div>

      <div className="relative mt-4 h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="count"
              nameKey="status"
              innerRadius={65}
              outerRadius={90}
              paddingAngle={3}
              stroke="none"
            >
              {data.map((item) => (
                <Cell key={item.status} fill={item.fill} />
              ))}
            </Pie>

            <Tooltip />
          </PieChart>
        </ResponsiveContainer>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-semibold">
            {total.toLocaleString("en-IN")}
          </span>
          <span className="text-xs text-muted-foreground">
            Total Orders
          </span>
        </div>
      </div>

      <div className="mt-3 space-y-3">
        {data.map((item) => (
          <div
            key={item.status}
            className="flex items-center justify-between text-sm"
          >
            <div className="flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: item.fill }}
              />
              <span>{item.status}</span>
            </div>

            <span className="font-medium tabular-nums">
              {item.count}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
