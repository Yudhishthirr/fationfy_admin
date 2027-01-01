
"use client";

import { useState } from "react";
import { Loader2, Save } from "lucide-react";

import { Button } from "@/components/ui/button";

import { useUpdateOrder } from "../hooks/use-orders";

import type {
  Order,
  OrderStatus,
  PaymentStatus,
} from "../types/order.types";

interface Props {
  order: Order;
}

const orderStatuses: OrderStatus[] = [
  "pending",
  "confirmed",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
];

const paymentStatuses: PaymentStatus[] = [
  "pending",
  "paid",
  "failed",
  "refunded",
];

export function OrderStatusActions({ order }: Props) {
  const [status, setStatus] = useState<OrderStatus>(order.status);

  const [paymentStatus, setPaymentStatus] =
    useState<PaymentStatus>(order.paymentStatus);

  const updateMutation = useUpdateOrder();

  const hasChanges =
    status !== order.status ||
    paymentStatus !== order.paymentStatus;

  const handleUpdate = async () => {
    try {
      await updateMutation.mutateAsync({
        id: order.id,
        status,
        paymentStatus,
      });
    } catch (error) {
      console.error("Failed to update order:", error);
    }
  };

  return (
    <section className="rounded-xl border border-[#E5E7E0] bg-white">
      <div className="border-b border-[#E5E7E0] p-5">
        <h2 className="text-base font-semibold">
          Update order
        </h2>

        <p className="mt-1 text-xs text-neutral-400">
          Manage order and payment status.
        </p>
      </div>

      <div className="space-y-5 p-5">
        <div className="space-y-2">
          <label className="text-xs font-medium">
            Order status
          </label>

          <select
            value={status}
            onChange={(event) =>
              setStatus(event.target.value as OrderStatus)
            }
            className="h-10 w-full rounded-lg border border-[#E5E7E0] bg-white px-3 text-xs outline-none focus:border-[#A3FF12]"
          >
            {orderStatuses.map((item) => (
              <option key={item} value={item}>
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-medium">
            Payment status
          </label>

          <select
            value={paymentStatus}
            onChange={(event) =>
              setPaymentStatus(
                event.target.value as PaymentStatus
              )
            }
            className="h-10 w-full rounded-lg border border-[#E5E7E0] bg-white px-3 text-xs outline-none focus:border-[#A3FF12]"
          >
            {paymentStatuses.map((item) => (
              <option key={item} value={item}>
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </option>
            ))}
          </select>
        </div>

        {updateMutation.isError && (
          <p className="text-xs text-red-600">
            Failed to update order. Please try again.
          </p>
        )}

        {updateMutation.isSuccess && (
          <p className="text-xs text-green-600">
            Order updated successfully.
          </p>
        )}

        <Button
          onClick={handleUpdate}
          disabled={!hasChanges || updateMutation.isPending}
          className="h-10 w-full gap-2 bg-[#A3FF12] text-xs font-semibold text-black hover:bg-[#91E600]"
        >
          {updateMutation.isPending ? (
            <Loader2 size={15} className="animate-spin" />
          ) : (
            <Save size={15} />
          )}

          Save changes
        </Button>
      </div>
    </section>
  );
}
