
import {
  Package,
  IndianRupee,
  CalendarDays,
  CreditCard,
} from "lucide-react";

import type { Order } from "../types/order.types";

interface Props {
  order: Order;
}

export function OrderOverview({ order }: Props) {
  const items = [
    {
      label: "Order total",
      value: `₹${order.total.toLocaleString("en-IN")}`,
      icon: IndianRupee,
    },
    {
      label: "Total items",
      value: order.items.reduce(
        (total, item) => total + item.quantity,
        0
      ),
      icon: Package,
    },
    {
      label: "Payment method",
      value: order.paymentMethod.toUpperCase(),
      icon: CreditCard,
    },
    {
      label: "Order date",
      value: new Date(order.createdAt).toLocaleDateString("en-IN"),
      icon: CalendarDays,
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.label}
            className="rounded-xl border border-[#E5E7E0] bg-white p-4"
          >
            <div className="flex items-center justify-between">
              <p className="text-xs text-neutral-500">
                {item.label}
              </p>
              <Icon size={17} className="text-neutral-400" />
            </div>

            <h3 className="mt-3 text-lg font-bold text-[#171717]">
              {item.value}
            </h3>
          </div>
        );
      })}
    </div>
  );
}
