"use client";

import Link from "next/link";
import { Download, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ProductsHeader() {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <div className="mb-2 flex items-center gap-2 text-xs text-neutral-400">
          <span>Store</span>
          <span>/</span>
          <span className="text-neutral-700">Products</span>
        </div>

        <h1 className="text-3xl font-bold tracking-tight">
          Products
        </h1>

        <p className="mt-1 text-sm text-neutral-500">
          Manage your product catalog and inventory.
        </p>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          className="h-10 gap-2 border-[#E5E7E0] bg-white text-xs"
          onClick={() => alert("Product export will be connected later.")}
        >
          <Download size={15} />
          Export
        </Button>

        <Link href="/admin/products/new">
          <Button className="h-10 gap-2 bg-[#A3FF12] text-xs font-semibold text-[#171717] hover:bg-[#91E600]">
            <Plus size={16} />
            Add product
          </Button>
        </Link>
      </div>
    </div>
  );
}