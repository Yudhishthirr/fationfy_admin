
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  ShoppingBag,
  MoreHorizontal,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { orders } from "../data/orders.data";
import { OrderStatusBadge } from "./order-status-badge";
import type { OrderStatus } from "../types/order.types";

const tabs = [
  "All orders",
  "Pending",
  "Confirmed",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

export function OrdersTable() {
  const [activeTab, setActiveTab] = useState("All orders");
  const [search, setSearch] = useState("");
  const [paymentFilter, setPaymentFilter] = useState("All payments");
  const [dateFilter, setDateFilter] = useState("All dates");
  const [page, setPage] = useState(1);

  const pageSize = 6;

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const query = search.toLowerCase();

      const matchesSearch =
        order.id.toLowerCase().includes(query) ||
        order.customer.toLowerCase().includes(query) ||
        order.email.toLowerCase().includes(query);

      const matchesStatus =
        activeTab === "All orders" || order.status === activeTab;

      const matchesPayment =
        paymentFilter === "All payments" ||
        order.paymentStatus === paymentFilter;

      const matchesDate =
        dateFilter === "All dates" ||
        (dateFilter === "Today" && order.date.startsWith("Today")) ||
        (dateFilter === "Yesterday" && order.date === "Yesterday");

      return (
        matchesSearch &&
        matchesStatus &&
        matchesPayment &&
        matchesDate
      );
    });
  }, [search, activeTab, paymentFilter, dateFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredOrders.length / pageSize)
  );

  const currentOrders = filteredOrders.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  const resetFilters = () => {
    setSearch("");
    setActiveTab("All orders");
    setPaymentFilter("All payments");
    setDateFilter("All dates");
    setPage(1);
  };

  const selectTab = (tab: string) => {
    setActiveTab(tab);
    setPage(1);
  };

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
          {filteredOrders.length} orders
        </span>
      </div>

      {/* Status tabs */}
      <div className="flex gap-5 overflow-x-auto border-b border-[#E5E7E0] px-5 pt-3">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => selectTab(tab)}
            className={`relative whitespace-nowrap pb-3 text-xs font-medium transition ${
              activeTab === tab
                ? "text-[#171717]"
                : "text-neutral-400 hover:text-neutral-700"
            }`}
          >
            {tab}

            {activeTab === tab && (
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
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
            placeholder="Search order ID or customer..."
            className="h-10 border-[#E5E7E0] pl-9 pr-9 text-xs shadow-none focus-visible:ring-[#A3FF12]"
          />

          {search && (
            <button
              onClick={() => {
                setSearch("");
                setPage(1);
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              <X size={14} className="text-neutral-400" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={paymentFilter}
            onChange={(event) => {
              setPaymentFilter(event.target.value);
              setPage(1);
            }}
            className="h-10 rounded-lg border border-[#E5E7E0] bg-white px-3 text-xs outline-none focus:border-[#A3FF12]"
          >
            <option>All payments</option>
            <option>Paid</option>
            <option>Pending</option>
            <option>Failed</option>
            <option>Refunded</option>
          </select>

          <select
            value={dateFilter}
            onChange={(event) => {
              setDateFilter(event.target.value);
              setPage(1);
            }}
            className="h-10 rounded-lg border border-[#E5E7E0] bg-white px-3 text-xs outline-none focus:border-[#A3FF12]"
          >
            <option>All dates</option>
            <option>Today</option>
            <option>Yesterday</option>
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
            {currentOrders.map((order) => (
              <tr
                key={order.id}
                className="border-b border-[#E5E7E0] transition hover:bg-[#FAFAF8]"
              >
                <td className="px-5 py-4">
                  <Link
                    href={`/admin/orders/${order.id}`}
                    className="text-xs font-semibold hover:underline"
                  >
                    #{order.id}
                  </Link>
                </td>

                <td className="px-4 py-4">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F0F1EC] text-[10px] font-semibold">
                      {order.initials}
                    </div>

                    <div>
                      <p className="text-xs font-semibold">
                        {order.customer}
                      </p>
                      <p className="mt-0.5 text-[10px] text-neutral-400">
                        {order.email}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="px-4 py-4 text-xs text-neutral-500">
                  {order.date}
                </td>

                <td className="px-4 py-4 text-xs text-neutral-500">
                  {order.items} items
                </td>

                <td className="px-4 py-4 text-xs font-semibold">
                  ₹{order.total.toFixed(2)}
                </td>

                <td className="px-4 py-4">
                  <div className="space-y-1">
                    <p className="text-xs font-medium">
                      {order.paymentMethod}
                    </p>
                    <OrderStatusBadge status={order.paymentStatus} />
                  </div>
                </td>

                <td className="px-4 py-4">
                  <OrderStatusBadge
                    status={order.status as OrderStatus}
                  />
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
            ))}

            {currentOrders.length === 0 && (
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
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4">
        <p className="text-xs text-neutral-400">
          Showing{" "}
          <span className="font-semibold text-neutral-700">
            {filteredOrders.length === 0
              ? 0
              : (page - 1) * pageSize + 1}
            –{Math.min(page * pageSize, filteredOrders.length)}
          </span>{" "}
          of {filteredOrders.length} orders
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
            onClick={() =>
              setPage((value) => Math.min(totalPages, value + 1))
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
