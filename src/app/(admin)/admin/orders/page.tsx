

"use client";

import { useState } from "react";

import { OrdersHeader } from "@/features/orders/components/orders-header";
import { OrdersStats } from "@/features/orders/components/orders-stats";
import { OrdersTable } from "@/features/orders/components/orders-table";

import {
  useOrders,
  useOrderStats,
} from "@/features/orders/hooks/use-orders";

import type {
  OrderStatus,
  PaymentStatus,
} from "@/features/orders/types/order.types";

export default function OrdersPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<OrderStatus | "all">("all");
  const [paymentStatus, setPaymentStatus] =
    useState<PaymentStatus | "all">("all");

  const pageSize = 10;

  const {
    data: ordersData,
    isLoading: ordersLoading,
    isError: ordersError,
  } = useOrders({
    page,
    pageSize,
    search,
    status,
    paymentStatus,
  });

  const {
    data: stats,
    isLoading: statsLoading,
  } = useOrderStats();

  const handleReset = () => {
    setSearch("");
    setStatus("all");
    setPaymentStatus("all");
    setPage(1);
  };
  console.log("order data", ordersData);
  return (
    <div className="space-y-6">
      <OrdersHeader />

      <OrdersStats
        stats={stats}
        isLoading={statsLoading}
      />

      <OrdersTable
        orders={ordersData?.orders ?? []}
        total={ordersData?.total ?? 0}
        totalPages={ordersData?.totalPages ?? 1}
        page={page}
        pageSize={pageSize}
        search={search}
        status={status}
        paymentStatus={paymentStatus}
        isLoading={ordersLoading}
        isError={ordersError}
        onSearchChange={(value) => {
          setSearch(value);
          setPage(1);
        }}
        onStatusChange={(value) => {
          setStatus(value);
          setPage(1);
        }}
        onPaymentStatusChange={(value) => {
          setPaymentStatus(value);
          setPage(1);
        }}
        onPageChange={setPage}
        onReset={handleReset}
      />
    </div>
  );
}

// import { OrdersHeader } from "@/features/orders/components/orders-header";
// import { OrdersStats } from "@/features/orders/components/orders-stats";
// import { OrdersTable } from "@/features/orders/components/orders-table";

// export default function OrdersPage() {
//   return (
//     <div className="space-y-6">
//       <OrdersHeader />
//       <OrdersStats />
//       <OrdersTable />
//     </div>
//   );
// }
