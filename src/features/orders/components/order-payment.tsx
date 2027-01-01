
import { CreditCard, IndianRupee } from "lucide-react";

import type { Order, PaymentStatus } from "../types/order.types";

interface Props {
  order: Order;
}

const paymentStyles: Record<PaymentStatus, string> = {
  pending: "bg-amber-50 text-amber-700",
  paid: "bg-green-50 text-green-700",
  failed: "bg-red-50 text-red-700",
  refunded: "bg-neutral-100 text-neutral-600",
};

export function OrderPayment({ order }: Props) {
  const paymentMethod = {
    card: "Credit / Debit Card",
    upi: "UPI",
    cod: "Cash on Delivery",
  }[order.paymentMethod];

  return (
    <section className="rounded-xl border border-[#E5E7E0] bg-white">
      <div className="border-b border-[#E5E7E0] p-5">
        <h2 className="text-base font-semibold">
          Payment information
        </h2>
      </div>

      <div className="space-y-4 p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F5F5F2]">
            <CreditCard size={17} className="text-neutral-500" />
          </div>

          <div>
            <p className="text-xs font-medium">{paymentMethod}</p>
            <p className="mt-0.5 text-[10px] text-neutral-400">
              Payment method
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs text-neutral-500">
            Payment status
          </span>

          <span
            className={`rounded-full px-2.5 py-1 text-[10px] font-semibold capitalize ${paymentStyles[order.paymentStatus]}`}
          >
            {order.paymentStatus}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs text-neutral-500">Subtotal</span>
          <span className="text-xs font-medium">
            ₹{order.subtotal.toLocaleString("en-IN")}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs text-neutral-500">Shipping fee</span>
          <span className="text-xs font-medium">
            ₹{order.shippingFee.toLocaleString("en-IN")}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs text-neutral-500">Tax</span>
          <span className="text-xs font-medium">
            ₹{order.tax.toLocaleString("en-IN")}
          </span>
        </div>

        <div className="border-t border-dashed border-[#E5E7E0] pt-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold">Total</span>
            <span className="flex items-center gap-1 text-lg font-bold">
              <IndianRupee size={16} />
              {order.total.toLocaleString("en-IN")}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
