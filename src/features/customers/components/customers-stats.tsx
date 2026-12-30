
"use client";

import {
  Users,
  UserCheck,
  UserPlus,
  Wallet,
} from "lucide-react";
import type { CustomerStats } from "../types/customer.types";

interface Props {
  stats: CustomerStats;
}

export function CustomersStats({ stats }: Props) {
  const items = [
    {
      label: "Total Customers",
      value: stats.totalCustomers.toLocaleString("en-IN"),
      icon: Users,
      description: "Registered customers",
    },
    {
      label: "Active Customers",
      value: stats.activeCustomers.toLocaleString("en-IN"),
      icon: UserCheck,
      description: "Currently active",
    },
    {
      label: "New Customers",
      value: stats.newCustomers.toLocaleString("en-IN"),
      icon: UserPlus,
      description: "This month",
    },
    {
      label: "Total Revenue",
      value: `₹${stats.totalRevenue.toLocaleString("en-IN")}`,
      icon: Wallet,
      description: "Customer purchases",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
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
              {item.value}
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
