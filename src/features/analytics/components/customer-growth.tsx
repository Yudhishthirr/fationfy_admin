
"use client";

import {
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import type { CustomerGrowthData } from "../types/analytics.types";

interface Props {
  data: CustomerGrowthData[];
}

export function CustomerGrowth({ data }: Props) {
  return (
    <div className="rounded-xl border bg-card p-5">
      <div className="mb-6">
        <h3 className="font-semibold">Customer Growth</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          New customer registrations over time.
        </p>
      </div>

      <div className="h-[260px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient
                id="customerGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="#A3FF12"
                  stopOpacity={0.3}
                />
                <stop
                  offset="95%"
                  stopColor="#A3FF12"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="var(--border)"
            />

            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12 }}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11 }}
            />

            <Tooltip
              contentStyle={{
                borderRadius: "10px",
                border: "1px solid var(--border)",
                backgroundColor: "var(--card)",
              }}
            />

            <Area
              type="monotone"
              dataKey="customers"
              name="Customers"
              stroke="#A3FF12"
              strokeWidth={2}
              fill="url(#customerGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
