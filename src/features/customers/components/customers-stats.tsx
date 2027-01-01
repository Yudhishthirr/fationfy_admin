
"use client";

import { Users, UserPlus } from "lucide-react";
import type { CustomerStats } from "../types/customer.types";

interface Props {
  stats?: CustomerStats;
  isLoading?: boolean;
}

export function CustomersStats({
  stats,
  isLoading = false,
}: Props) {
  const items = [
    {
      label: "Total Customers",
      value: stats?.totalCustomers ?? 0,
      icon: Users,
      description: "Registered customers",
    },
    {
      label: "New Customers",
      value: stats?.newCustomersThisMonth ?? 0,
      icon: UserPlus,
      description: "This month",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.label}
            className="rounded-xl border bg-card p-5"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                {item.label}
              </p>

              <Icon className="h-4 w-4 text-muted-foreground" />
            </div>

            <p className="mt-3 text-2xl font-semibold">
              {isLoading
                ? "..."
                : item.value.toLocaleString("en-IN")}
            </p>

            <p className="mt-1 text-xs text-muted-foreground">
              {item.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}
