
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  MoreHorizontal,
  Package,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { useProducts } from "../hooks/use-products";
import { ProductStatusBadge } from "./product-status-badge";

export function ProductsTable() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All status");
  const [page, setPage] = useState(1);

  const pageSize = 6;

  const isActive =
    status === "Active"
      ? true
      : status === "Inactive"
        ? false
        : undefined;

  const {
    data,
    isLoading,
    isError,
    error,
  } = useProducts({
    page,
    pageSize,
    search,
    isActive,
  });

  const products = data?.data ?? [];
  const totalProducts = data?.total ?? 0;
  const totalPages = Math.max(data?.totalPages ?? 1, 1);

  const resetFilters = () => {
    setSearch("");
    setStatus("All status");
    setPage(1);
  };

  return (
    <section className="overflow-hidden rounded-xl border border-[#E5E7E0] bg-white">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7E0] p-5">
        <div>
          <h2 className="text-base font-semibold">All products</h2>
          <p className="mt-1 text-xs text-neutral-400">
            Manage your products, prices and availability.
          </p>
        </div>

        <span className="rounded-full bg-[#A3FF12]/20 px-3 py-1.5 text-[10px] font-semibold">
          {totalProducts} products
        </span>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 border-b border-[#E5E7E0] p-4">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="h-9 min-w-[200px] rounded-lg border border-[#E5E7E0] px-3 text-xs outline-none focus:border-neutral-400"
        />

        <select
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(1);
          }}
          className="h-9 rounded-lg border border-[#E5E7E0] bg-white px-3 text-xs outline-none"
        >
          <option value="All status">All status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

        <Button
          variant="ghost"
          size="sm"
          onClick={resetFilters}
          className="text-xs text-neutral-500"
        >
          Reset filters
        </Button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[650px] text-left">
          <thead>
            <tr className="border-b border-[#E5E7E0] bg-[#FAFAF8]">
              {[
                "Product",
                "Category ID",
                "Price",
                "Compare at",
                "Sizes",
                "Status",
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
            {isLoading && (
              <tr>
                <td colSpan={7} className="py-16 text-center text-xs text-neutral-400">
                  Loading products...
                </td>
              </tr>
            )}

            {isError && (
              <tr>
                <td colSpan={7} className="py-16 text-center">
                  <p className="text-sm font-semibold text-red-500">
                    Failed to load products
                  </p>
                  <p className="mt-1 text-xs text-neutral-400">
                    {error instanceof Error
                      ? error.message
                      : "Something went wrong."}
                  </p>
                </td>
              </tr>
            )}

            {!isLoading && !isError && products.map((product) => (
              <tr
                key={product.id}
                className="border-b border-[#E5E7E0] transition hover:bg-[#FAFAF8]"
              >
                {/* Product */}
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#F0F1EC]">
                      {product.image_url ? (
                        <img
                          src={product.image_url}
                          alt={product.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <Package size={19} className="text-neutral-400" />
                      )}
                    </div>

                    <div>
                      <Link
                        href={`/admin/products/${product.id}`}
                        className="text-xs font-semibold hover:underline"
                      >
                        {product.name}
                      </Link>

                      <p className="mt-1 text-[10px] text-neutral-400">
                        {product.slug}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Category */}
                <td className="px-4 py-4 text-xs text-neutral-500">
                  {product.category_id.slice(0, 8)}...
                </td>

                {/* Price */}
                <td className="px-4 py-4">
                  <p className="text-xs font-semibold">
                    ₹{product.price.toLocaleString("en-IN")}
                  </p>
                </td>

                {/* Compare at price */}
                <td className="px-4 py-4">
                  {product.compare_at_price != null ? (
                    <p className="text-xs text-neutral-400 line-through">
                      ₹{product.compare_at_price.toLocaleString("en-IN")}
                    </p>
                  ) : (
                    <span className="text-xs text-neutral-400">—</span>
                  )}
                </td>

                {/* Sizes */}
                <td className="px-4 py-4">
                  <div className="flex flex-wrap gap-1">
                    {product.sizes?.map((size) => (
                      <span
                        key={size}
                        className="rounded bg-[#F0F1EC] px-1.5 py-1 text-[9px] font-medium"
                      >
                        {size}
                      </span>
                    ))}
                  </div>
                </td>

                {/* Status */}
                <td className="px-4 py-4">
                  <ProductStatusBadge
                    status={product.is_active ? "Active" : "Inactive"}
                  />
                </td>

                {/* Actions */}
                <td className="px-4 py-4 text-right">
                  <Button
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
            ))}

            {!isLoading && !isError && products.length === 0 && (
              <tr>
                <td colSpan={7} className="px-5 py-16 text-center">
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

      {/* Pagination */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4">
        <p className="text-xs text-neutral-400">
          Showing{" "}
          <span className="font-semibold text-neutral-700">
            {totalProducts === 0
              ? 0
              : (page - 1) * pageSize + 1}
            –{Math.min(page * pageSize, totalProducts)}
          </span>{" "}
          of {totalProducts} products
        </p>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            disabled={page === 1 || isLoading}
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
            disabled={page >= totalPages || isLoading}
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
