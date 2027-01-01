
"use client";

import Link from "next/link";
import {
  Search,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  ShoppingBag,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { OrderStatusBadge } from "./order-status-badge";

import type {
  Order,
  OrderStatus,
  PaymentStatus,
} from "../types/order.types";

interface OrdersTableProps {
  orders: Order[];
  total: number;
  totalPages: number;
  page: number;
  pageSize: number;
  search: string;
  status: OrderStatus | "all";
  paymentStatus: PaymentStatus | "all";
  isLoading: boolean;
  isError: boolean;

  onSearchChange: (value: string) => void;
  onStatusChange: (value: OrderStatus | "all") => void;
  onPaymentStatusChange: (
    value: PaymentStatus | "all"
  ) => void;
  onPageChange: (page: number) => void;
  onReset: () => void;
}

const tabs: {
  label: string;
  value: OrderStatus | "all";
}[] = [
  { label: "All orders", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "Confirmed", value: "confirmed" },
  { label: "Processing", value: "processing" },
  { label: "Shipped", value: "shipped" },
  { label: "Delivered", value: "delivered" },
  { label: "Cancelled", value: "cancelled" },
];

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatPaymentMethod = (method: string) => {
  const methods: Record<string, string> = {
    card: "Card",
    upi: "UPI",
    cod: "Cash on delivery",
  };

  return methods[method] ?? method;
};

const formatPaymentStatus = (status: PaymentStatus) => {
  const styles: Record<PaymentStatus, string> = {
    paid: "bg-green-50 text-green-700",
    pending: "bg-amber-50 text-amber-700",
    failed: "bg-red-50 text-red-700",
    refunded: "bg-neutral-100 text-neutral-600",
  };

  return (
    <span
      className={`inline-flex rounded-full px-2 py-1 text-[10px] font-medium ${styles[status]}`}
    >
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};

const getInitials = (name: string) => {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
};

export function OrdersTable({
  orders,
  total,
  totalPages,
  page,
  pageSize,
  search,
  status,
  paymentStatus,
  isLoading,
  isError,
  onSearchChange,
  onStatusChange,
  onPaymentStatusChange,
  onPageChange,
  onReset,
}: OrdersTableProps) {
  const start = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, total);

  return (
    <section className="overflow-hidden rounded-xl border border-[#E5E7E0] bg-white">
      {/* Heading */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7E0] p-5">
        <div>
          <h2 className="text-base font-semibold">All orders</h2>

          <p className="mt-1 text-xs text-neutral-400">
            View and manage your customer orders.
          </p>
        </div>

        <span className="rounded-full bg-[#A3FF12]/20 px-3 py-1.5 text-[10px] font-semibold">
          {total} orders
        </span>
      </div>

      {/* Status tabs */}
      <div className="flex gap-5 overflow-x-auto border-b border-[#E5E7E0] px-5 pt-3">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => onStatusChange(tab.value)}
            className={`relative whitespace-nowrap pb-3 text-xs font-medium transition ${
              status === tab.value
                ? "text-[#171717]"
                : "text-neutral-400 hover:text-neutral-700"
            }`}
          >
            {tab.label}

            {status === tab.value && (
              <span className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#A3FF12]" />
            )}
          </button>
        ))}
      </div>

      {/* Search and filters */}
      <div className="flex flex-col gap-3 border-b border-[#E5E7E0] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-[300px]">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400"
          />

          <Input
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search order ID or customer..."
            className="h-10 border-[#E5E7E0] pl-9 pr-9 text-xs shadow-none focus-visible:ring-[#A3FF12]"
          />

          {search && (
            <button
              onClick={() => onSearchChange("")}
              className="absolute right-3 top-1/2 -translate-y-1/2"
              aria-label="Clear search"
            >
              <X size={14} className="text-neutral-400" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={paymentStatus}
            onChange={(event) =>
              onPaymentStatusChange(
                event.target.value as PaymentStatus | "all"
              )
            }
            className="h-10 rounded-lg border border-[#E5E7E0] bg-white px-3 text-xs outline-none focus:border-[#A3FF12]"
          >
            <option value="all">All payments</option>
            <option value="paid">Paid</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
            <option value="refunded">Refunded</option>
          </select>

          <Button
            variant="outline"
            onClick={onReset}
            className="h-10 gap-2 border-[#E5E7E0] text-xs"
          >
            <SlidersHorizontal size={14} />
            Reset
          </Button>
        </div>
      </div>

      {/* Orders table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] text-left">
          <thead>
            <tr className="border-b border-[#E5E7E0] bg-[#FAFAF8]">
              {[
                "Order ID",
                "Customer",
                "Date",
                "Items",
                "Total",
                "Payment",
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
            {isLoading ? (
              <tr>
                <td colSpan={8} className="px-5 py-16 text-center">
                  <p className="text-xs text-neutral-400">
                    Loading orders...
                  </p>
                </td>
              </tr>
            ) : isError ? (
              <tr>
                <td colSpan={8} className="px-5 py-16 text-center">
                  <p className="text-sm font-semibold text-red-600">
                    Failed to load orders
                  </p>
                  <p className="mt-1 text-xs text-neutral-400">
                    Please try refreshing the page.
                  </p>
                </td>
              </tr>
            ) : orders.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-5 py-16 text-center">
                  <ShoppingBag
                    size={28}
                    className="mx-auto mb-3 text-neutral-300"
                  />

                  <p className="text-sm font-semibold">
                    No orders found
                  </p>

                  <p className="mt-1 text-xs text-neutral-400">
                    Try changing your search or filters.
                  </p>
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr
                  key={order.id}
                  className="border-b border-[#E5E7E0] transition hover:bg-[#FAFAF8]"
                >
                  <td className="px-5 py-4">
                    <Link
                      href={`/admin/orders/${order.id}`}
                      className="text-xs font-semibold hover:underline"
                    >
                      #{order.orderNumber}
                    </Link>
                  </td>

                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F0F1EC] text-[10px] font-semibold">
                        {getInitials(order.deliveryName)}
                      </div>

                      <div>
                        <p className="text-xs font-semibold">
                          {order.deliveryName}
                        </p>

                        <p className="mt-0.5 text-[10px] text-neutral-400">
                          {order.deliveryPhone}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-4 text-xs text-neutral-500">
                    {formatDate(order.createdAt)}
                  </td>

                  <td className="px-4 py-4 text-xs text-neutral-500">
                    {order.items.length} items
                  </td>

                  <td className="px-4 py-4 text-xs font-semibold">
                    ₹{order.total.toLocaleString("en-IN", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </td>

                  <td className="px-4 py-4">
                    <div className="space-y-1.5">
                      <p className="text-xs font-medium">
                        {formatPaymentMethod(order.paymentMethod)}
                      </p>

                      {formatPaymentStatus(order.paymentStatus)}
                    </div>
                  </td>

                  <td className="px-4 py-4">
                    <OrderStatusBadge status={order.status} />
                  </td>

                  <td className="px-4 py-4 text-right">
                    <Link
                      href={`/admin/orders/${order.id}`}
                      title="View order"
                      className="inline-flex rounded-md p-2 text-neutral-400 hover:bg-neutral-100 hover:text-black"
                    >
                      <ArrowUpRight size={15} />
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4">
        <p className="text-xs text-neutral-400">
          Showing{" "}
          <span className="font-semibold text-neutral-700">
            {start}–{end}
          </span>{" "}
          of {total} orders
        </p>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            disabled={page === 1 || isLoading}
            onClick={() => onPageChange(Math.max(1, page - 1))}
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
            onClick={() =>
              onPageChange(Math.min(totalPages, page + 1))
            }
            className="h-8 w-8 border-[#E5E7E0]"
          >
            <ChevronRight size={15} />
          </Button>
        </div>
      </div>
    </section>
  );
}
