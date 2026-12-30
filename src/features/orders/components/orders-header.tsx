
"use client";

import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export function OrdersHeader() {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <div className="mb-2 flex items-center gap-2 text-xs text-neutral-400">
          <span>Store</span>
          <span>/</span>
          <span className="text-neutral-700">Orders</span>
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-[#171717]">
          Orders
        </h1>

        <p className="mt-1 text-sm text-neutral-500">
          Manage and track all your store orders.
        </p>
      </div>

      <Button
        variant="outline"
        onClick={() => alert("Order export will be connected later.")}
        className="h-10 gap-2 border-[#E5E7E0] bg-white text-xs"
      >
        <Download size={15} />
        Export orders
      </Button>
    </div>
  );
}
