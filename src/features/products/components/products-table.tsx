
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  MoreHorizontal,
  Package,
  ChevronLeft,
  ChevronRight,
  Star,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { products } from "../data/products.data";
import { ProductStatusBadge } from "./product-status-badge";
import { ProductsFilters } from "./products-filters";

export function ProductsTable() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All categories");
  const [status, setStatus] = useState("All status");
  const [stockStatus, setStockStatus] = useState("All stock");
  const [page, setPage] = useState(1);

  const pageSize = 6;

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.sku.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All categories" || product.category === category;

      const matchesStatus =
        status === "All status" || product.status === status;

      const currentStockStatus =
        product.stock === 0
          ? "Out of Stock"
          : product.stock <= 10
            ? "Low Stock"
            : "In Stock";

      const matchesStock =
        stockStatus === "All stock" || currentStockStatus === stockStatus;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesStatus &&
        matchesStock
      );
    });
  }, [search, category, status, stockStatus]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / pageSize));

  const currentProducts = filteredProducts.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  const resetFilters = () => {
    setSearch("");
    setCategory("All categories");
    setStatus("All status");
    setStockStatus("All stock");
    setPage(1);
  };

  return (
    <section className="overflow-hidden rounded-xl border border-[#E5E7E0] bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7E0] p-5">
        <div>
          <h2 className="text-base font-semibold">All products</h2>
          <p className="mt-1 text-xs text-neutral-400">
            Manage your products, prices and availability.
          </p>
        </div>

        <span className="rounded-full bg-[#A3FF12]/20 px-3 py-1.5 text-[10px] font-semibold">
          {filteredProducts.length} products
        </span>
      </div>

      <ProductsFilters
        search={search}
        setSearch={(value) => {
          setSearch(value);
          setPage(1);
        }}
        category={category}
        setCategory={(value) => {
          setCategory(value);
          setPage(1);
        }}
        status={status}
        setStatus={(value) => {
          setStatus(value);
          setPage(1);
        }}
        stockStatus={stockStatus}
        setStockStatus={(value) => {
          setStockStatus(value);
          setPage(1);
        }}
        resetFilters={resetFilters}
      />

      <div className="overflow-x-auto">
        <table className="w-full min-w-[850px] text-left">
          <thead>
            <tr className="border-b border-[#E5E7E0] bg-[#FAFAF8]">
              {[
                "Product",
                "SKU",
                "Category",
                "Price",
                "Stock",
                "Status",
                "Featured",
                "Action",
              ].map((heading) => (
                <th
                  key={heading}
                  className="px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-neutral-400 first:pl-5 last:text-right"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {currentProducts.map((product) => {
              const currentStockStatus =
                product.stock === 0
                  ? "Out of Stock"
                  : product.stock <= 10
                    ? "Low Stock"
                    : "In Stock";

              return (
                <tr
                  key={product.id}
                  className="border-b border-[#E5E7E0] transition hover:bg-[#FAFAF8]"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#F0F1EC]">
                        <Package size={19} className="text-neutral-400" />
                      </div>

                      <div>
                        <Link
                          href={`/admin/products/${product.id}`}
                          className="text-xs font-semibold hover:underline"
                        >
                          {product.name}
                        </Link>
                        <p className="mt-1 text-[10px] text-neutral-400">
                          Added {product.createdAt}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-4 text-xs text-neutral-500">
                    {product.sku}
                  </td>

                  <td className="px-4 py-4 text-xs text-neutral-500">
                    {product.category}
                  </td>

                  <td className="px-4 py-4">
                    <p className="text-xs font-semibold">
                      ₹{product.price.toLocaleString("en-IN")}
                    </p>
                    {product.compareAtPrice && (
                      <p className="mt-1 text-[10px] text-neutral-400 line-through">
                        ₹{product.compareAtPrice.toLocaleString("en-IN")}
                      </p>
                    )}
                  </td>

                  <td className="px-4 py-4">
                    <p className="text-xs font-semibold">
                      {product.stock} units
                    </p>
                    <div className="mt-1">
                      <ProductStatusBadge status={currentStockStatus} />
                    </div>
                  </td>

                  <td className="px-4 py-4">
                    <ProductStatusBadge status={product.status} />
                  </td>

                  <td className="px-4 py-4">
                    {product.featured ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-medium text-amber-600">
                        <Star size={13} fill="currentColor" />
                        Featured
                      </span>
                    ) : (
                      <span className="text-[10px] text-neutral-400">—</span>
                    )}
                  </td>

                  <td className="px-4 py-4 text-right">
                    <Button
                      // asChild
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                    >
                      <Link
                        href={`/admin/products/${product.id}/edit`}
                        aria-label={`Edit ${product.name}`}
                      >
                        <MoreHorizontal size={17} />
                      </Link>
                    </Button>
                  </td>
                </tr>
              );
            })}

            {currentProducts.length === 0 && (
              <tr>
                <td colSpan={8} className="px-5 py-16 text-center">
                  <Package
                    size={28}
                    className="mx-auto mb-3 text-neutral-300"
                  />
                  <p className="text-sm font-semibold">No products found</p>
                  <p className="mt-1 text-xs text-neutral-400">
                    Try changing your search or filters.
                  </p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 p-4">
        <p className="text-xs text-neutral-400">
          Showing{" "}
          <span className="font-semibold text-neutral-700">
            {filteredProducts.length === 0
              ? 0
              : (page - 1) * pageSize + 1}
            –{Math.min(page * pageSize, filteredProducts.length)}
          </span>{" "}
          of {filteredProducts.length} products
        </p>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            disabled={page === 1}
            onClick={() => setPage((value) => Math.max(1, value - 1))}
            className="h-8 w-8 border-[#E5E7E0]"
          >
            <ChevronLeft size={15} />
          </Button>

          <span className="px-2 text-xs font-medium">
            {page} / {totalPages}
          </span>

          <Button
            variant="outline"
            size="icon"
            disabled={page === totalPages}
            onClick={() => setPage((value) => Math.min(totalPages, value + 1))}
            className="h-8 w-8 border-[#E5E7E0]"
          >
            <ChevronRight size={15} />
          </Button>
        </div>
      </div>
    </section>
  );
}
