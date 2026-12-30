
"use client";
import {
  Package,
  CheckCircle2,
  AlertTriangle,
  XCircle,
} from "lucide-react";

import { products } from "../data/products.data";

export function ProductsStats() {
  const total = products.length;
  const active = products.filter(
    (product) => product.status === "Active"
  ).length;
  const lowStock = products.filter(
    (product) => product.stock > 0 && product.stock <= 10
  ).length;
  const outOfStock = products.filter(
    (product) => product.stock === 0
  ).length;

  const stats = [
    {
      title: "Total products",
      value: total,
      subtitle: "Across all categories",
      icon: Package,
    },
    {
      title: "Active products",
      value: active,
      subtitle: "Currently published",
      icon: CheckCircle2,
    },
    {
      title: "Low stock",
      value: lowStock,
      subtitle: "Needs restocking",
      icon: AlertTriangle,
    },
    {
      title: "Out of stock",
      value: outOfStock,
      subtitle: "Currently unavailable",
      icon: XCircle,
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
