
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { OrderStatusBadge } from "./order-status-badge";

import type { Order } from "../types/order.types";

interface Props {
  order: Order;
}

export function OrderDetailsHeader({ order }: Props) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-xs text-neutral-400">
        <Link href="/admin" className="hover:text-black">
          Store
        </Link>
        <span>/</span>
        <Link href="/admin/orders" className="hover:text-black">
          Orders
        </Link>
        <span>/</span>
        <span className="text-neutral-700">
          {order.orderNumber}
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight text-[#171717]">
              {order.orderNumber}
            </h1>

            <OrderStatusBadge status={order.status} />
          </div>

          <p className="mt-1 text-sm text-neutral-500">
            Placed on{" "}
            {new Date(order.createdAt).toLocaleString("en-IN", {
              dateStyle: "medium",
              timeStyle: "short",
            })}
          </p>
        </div>

        <Link href="/admin/orders">
          <Button
            variant="outline"
            className="h-10 gap-2 border-[#E5E7E0] text-xs"
          >
            <ArrowLeft size={15} />
            Back to orders
          </Button>
        </Link>
      </div>
    </div>
  );
}
