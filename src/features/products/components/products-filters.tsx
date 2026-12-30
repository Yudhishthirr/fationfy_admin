
"use client";

import { Search, SlidersHorizontal, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { productCategories } from "../data/products.data";

interface ProductsFiltersProps {
  search: string;
  setSearch: (value: string) => void;
  category: string;
  setCategory: (value: string) => void;
  status: string;
  setStatus: (value: string) => void;
  stockStatus: string;
  setStockStatus: (value: string) => void;
  resetFilters: () => void;
}

export function ProductsFilters({
  search,
  setSearch,
  category,
  setCategory,
  status,
  setStatus,
  stockStatus,
  setStockStatus,
  resetFilters,
}: ProductsFiltersProps) {
  return (
    <div className="flex flex-col gap-3 border-b border-[#E5E7E0] p-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="relative w-full lg:max-w-[300px]">
        <Search
          size={15}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400"
        />

        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products or SKU..."
          className="h-10 border-[#E5E7E0] pl-9 pr-9 text-xs shadow-none focus-visible:ring-[#A3FF12]"
        />

        {search && (
          <button
            onClick={() => setSearch("")}
            className="absolute right-3 top-1/2 -translate-y-1/2"
          >
            <X size={14} className="text-neutral-400" />
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="h-10 rounded-lg border border-[#E5E7E0] bg-white px-3 text-xs outline-none focus:border-[#A3FF12]"
        >
          {productCategories.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="h-10 rounded-lg border border-[#E5E7E0] bg-white px-3 text-xs outline-none focus:border-[#A3FF12]"
        >
          <option>All statuses</option>
          <option>Active</option>
          <option>Draft</option>
          <option>Archived</option>
        </select>

        <select
          value={stockStatus}
          onChange={(e) => setStockStatus(e.target.value)}
          className="h-10 rounded-lg border border-[#E5E7E0] bg-white px-3 text-xs outline-none focus:border-[#A3FF12]"
        >
          <option>All stock</option>
          <option>In Stock</option>
          <option>Low Stock</option>
          <option>Out of Stock</option>
        </select>

        <Button
          variant="outline"
          onClick={resetFilters}
          className="h-10 gap-2 border-[#E5E7E0] text-xs"
        >
          <SlidersHorizontal size={14} />
          Reset
        </Button>
      </div>
    </div>
  );
}
