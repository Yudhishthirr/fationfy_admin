
"use client";

import { Suspense, use } from "react";
import { useOrder } from "@/features/orders/hooks/use-orders";

import { OrderDetailsHeader } from "@/features/orders/components/order-details-header";
import { OrderOverview } from "@/features/orders/components/order-overview";
import { OrderItems } from "@/features/orders/components/order-items";
import { OrderDelivery } from "@/features/orders/components/order-delivery";
import { OrderPayment } from "@/features/orders/components/order-payment";
import { OrderStatusActions } from "@/features/orders/components/order-status-actions";

interface Props {
  params: Promise<{ id: string }>;
}

export default function OrderDetailsPage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[400px] items-center justify-center">
          <p className="text-sm text-neutral-400">
            Loading order details...
          </p>
        </div>
      }
    >
      <OrderContent params={params} />
    </Suspense>
  );
}

function OrderContent({ params }: Props) {
  const { id } = use(params);

  const {
    data: order,
    isLoading,
    isError,
  } = useOrder(id);

  if (isLoading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <p className="text-sm text-neutral-400">
          Loading order details...
        </p>
      </div>
    );
  }

  if (isError || !order) {
    return (
      <div className="rounded-xl border border-[#E5E7E0] bg-white p-10 text-center">
        <h2 className="text-base font-semibold">
          Order not found
        </h2>
        <p className="mt-2 text-sm text-neutral-400">
          Unable to load this order. Please try again.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <OrderDetailsHeader order={order} />

      <OrderOverview order={order} />

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <OrderItems items={order.items} />
          <OrderDelivery order={order} />
        </div>

        <div className="space-y-6">
          <OrderPayment order={order} />
          <OrderStatusActions order={order} />
        </div>
      </div>
    </div>
  );
}
