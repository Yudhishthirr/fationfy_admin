
"use client";

import {
  Package,
  CheckCircle2,
  AlertTriangle,
  Tag,
} from "lucide-react";

import { useProductStats } from "../hooks/use-products";

export function ProductsStats() {
  const { data, isLoading, isError } = useProductStats();

  const stats = [
    {
      title: "Total products",
      value: data?.total ?? 0,
      subtitle: "Across all categories",
      icon: Package,
    },
    {
      title: "Active products",
      value: data?.active ?? 0,
      subtitle: "Currently published",
      icon: CheckCircle2,
    },
    {
      title: "Inactive products",
      value: data?.inactive ?? 0,
      subtitle: "Currently unpublished",
      icon: AlertTriangle,
    },
    {
      title: "Discounted products",
      value: data?.discounted ?? 0,
      subtitle: "With compare-at pricing",
      icon: Tag,
    },
  ];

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

            <h3 className="mt-3 text-2xl font-bold tracking-tight">
              {isLoading ? "—" : isError ? "!" : stat.value}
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
