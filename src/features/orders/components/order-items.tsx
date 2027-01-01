
import { Package } from "lucide-react";

import type { OrderItem } from "../types/order.types";

interface Props {
  items: OrderItem[];
}

export function OrderItems({ items }: Props) {
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <section className="overflow-hidden rounded-xl border border-[#E5E7E0] bg-white">
      <div className="border-b border-[#E5E7E0] p-5">
        <h2 className="text-base font-semibold">Order items</h2>
        <p className="mt-1 text-xs text-neutral-400">
          Products included in this order.
        </p>
      </div>

      <div className="divide-y divide-[#E5E7E0]">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 p-4"
          >
            <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#F5F5F2]">
              {item.productImage ? (
                <img
                  src={item.productImage}
                  alt={item.productName}
                  className="h-full w-full object-cover"
                />
              ) : (
                <Package size={24} className="text-neutral-300" />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="truncate text-sm font-semibold">
                {item.productName}
              </h3>

              <p className="mt-1 text-xs text-neutral-400">
                {item.size ? `Size: ${item.size} · ` : ""}
                Qty: {item.quantity}
              </p>

              <p className="mt-1 text-xs text-neutral-500">
                ₹{item.price.toLocaleString("en-IN")} each
              </p>
            </div>

            <p className="shrink-0 text-sm font-semibold">
              ₹{(item.price * item.quantity).toLocaleString("en-IN")}
            </p>
          </div>
        ))}
      </div>

      <div className="space-y-3 border-t border-[#E5E7E0] bg-[#FAFAF8] p-5">
        <div className="flex justify-between text-xs">
          <span className="text-neutral-500">Items subtotal</span>
          <span className="font-medium">
            ₹{subtotal.toLocaleString("en-IN")}
          </span>
        </div>
      </div>
    </section>
  );
}
