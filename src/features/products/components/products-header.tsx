
"use client";

import { useState } from "react";
import { Plus, FolderPlus } from "lucide-react";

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
import { AddCategoryForm } from "./add-category-form";

export function ProductsHeader() {
  const [productDialogOpen, setProductDialogOpen] = useState(false);
  const [categoryDialogOpen, setCategoryDialogOpen] = useState(false);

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

      <div className="flex flex-wrap items-center gap-2">
        {/* Add Category */}
        <Dialog
          open={categoryDialogOpen}
          onOpenChange={setCategoryDialogOpen}
        >
          <DialogTrigger
            render={
              <Button variant="outline" className="h-10 gap-2 text-xs font-semibold">
                <FolderPlus size={16} />
                Add Category
              </Button>
            }
          />

          <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Add new category</DialogTitle>
              <DialogDescription>
                Create a new category for your store products.
              </DialogDescription>
            </DialogHeader>

            <AddCategoryForm
              onSuccess={() => setCategoryDialogOpen(false)}
            />
          </DialogContent>
        </Dialog>

        {/* Add Product */}
        <Dialog
          open={productDialogOpen}
          onOpenChange={setProductDialogOpen}
        >
          <DialogTrigger
            render={
              <Button className="h-10 gap-2 bg-[#A3FF12] text-xs font-semibold text-[#171717] hover:bg-[#91E600]">
                <Plus size={16} />
                Add Product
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

            <AddProductForm
              onSuccess={() => setProductDialogOpen(false)}
            />
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
