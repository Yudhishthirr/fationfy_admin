
"use client";

import { useState } from "react";

import { CustomersHeader } from "@/features/customers/components/customers-header";
import { CustomersStats } from "@/features/customers/components/customers-stats";
import { CustomersFilters } from "@/features/customers/components/customers-filters";
import { CustomersTable } from "@/features/customers/components/customers-table";
import { CustomersPagination } from "@/features/customers/components/customers-pagination";

import {
  useCustomers,
  useCustomerStats,
} from "@/features/customers/hooks/use-customers";

const PAGE_SIZE = 10;

export default function CustomersPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const {
    data,
    isLoading,
    isError,
    error,
  } = useCustomers({
    search,
    page,
    limit: PAGE_SIZE,
  });

  const { data: stats, isLoading: statsLoading } =
    useCustomerStats();

  const customers = data?.customers ?? [];
  const totalCustomers = data?.total ?? 0;
  const totalPages = Math.max(data?.totalPages ?? 1, 1);

  return (
    <div className="space-y-6">
      <CustomersHeader />

      <CustomersStats
        stats={stats}
        isLoading={statsLoading}
      />

      <div className="space-y-4">
        <CustomersFilters
          search={search}
          onSearchChange={(value) => {
            setSearch(value);
            setPage(1);
          }}
        />

        <div className="overflow-x-auto">
          {isLoading ? (
            <div className="rounded-xl border p-10 text-center text-sm text-muted-foreground">
              Loading customers...
            </div>
          ) : isError ? (
            <div className="rounded-xl border p-10 text-center text-sm text-destructive">
              {error instanceof Error
                ? error.message
                : "Failed to load customers."}
            </div>
          ) : (
            <CustomersTable customers={customers} />
          )}
        </div>

        {!isLoading && !isError && (
          <CustomersPagination
            page={page}
            totalPages={totalPages}
            totalCustomers={totalCustomers}
            pageSize={PAGE_SIZE}
            onPageChange={setPage}
          />
        )}
      </div>
    </div>
  );
}
