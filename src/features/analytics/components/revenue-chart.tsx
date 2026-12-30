
"use client";

import {
  CartesianGrid,
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import type { RevenueData } from "../types/analytics.types";

interface Props {
  data: RevenueData[];
}

export function RevenueChart({ data }: Props) {
  return (
    <div className="rounded-xl border bg-card p-5">
      <div className="mb-6">
        <h3 className="font-semibold">Revenue Overview</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Monthly revenue and order performance.
        </p>
      </div>

      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={data}
            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="var(--border)"
            />

            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 12 }}
            />

            <YAxis
              yAxisId="revenue"
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 11 }}
              tickFormatter={(value) => `₹${value / 1000}k`}
            />

            <YAxis
              yAxisId="orders"
              orientation="right"
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 11 }}
            />

            <Tooltip
              formatter={(value, name) => [
                name === "Revenue"
                  ? `₹${Number(value).toLocaleString("en-IN")}`
                  : value,
                name,
              ]}
              contentStyle={{
                borderRadius: "10px",
                border: "1px solid var(--border)",
                backgroundColor: "var(--card)",
              }}
            />

            <Bar
              yAxisId="revenue"
              dataKey="revenue"
              name="Revenue"
              fill="#A3FF12"
              radius={[4, 4, 0, 0]}
              barSize={24}
            />

            <Line
              yAxisId="orders"
              dataKey="orders"
              name="Orders"
              stroke="#3B82F6"
              strokeWidth={2}
              dot={false}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 flex items-center gap-5 text-xs text-muted-foreground">
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#A3FF12]" />
          Revenue
        </span>
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
          Orders
        </span>
      </div>
    </div>
  );
}
