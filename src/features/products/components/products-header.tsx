
"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { AddProductForm } from "./add-product-form";

export function ProductsHeader() {
  const [open, setOpen] = useState(false);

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
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger
          render={
            <Button className="h-10 gap-2 bg-[#A3FF12] text-xs font-semibold text-[#171717] hover:bg-[#91E600]">
              <Plus size={16} />
              Add product
            </Button>
          }
        />

        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Add new product</DialogTitle>
            <DialogDescription>
              Enter your product details to add it to your store.
            </DialogDescription>
          </DialogHeader>

          <AddProductForm onSuccess={() => setOpen(false)} />
        </DialogContent>
      </Dialog>
    </div>
  );
}
