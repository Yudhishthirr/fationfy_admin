
import { CustomersHeader } from "@/features/customers/components/customers-header";
import { CustomersStats } from "@/features/customers/components/customers-stats";
import { CustomersFilters } from "@/features/customers/components/customers-filters";
import { CustomersTable } from "@/features/customers/components/customers-table";
import { CustomersPagination } from "@/features/customers/components/customers-pagination";
import {
  customers,
  customerStats,
} from "@/features/customers/data/customers.data";

export default function CustomersPage() {
  return (
    <div className="space-y-6">
      <CustomersHeader />

      <CustomersStats stats={customerStats} />

      <div className="space-y-4">
        <CustomersFilters />

        <div className="overflow-x-auto">
          <CustomersTable customers={customers} />
        </div>

        <CustomersPagination
          page={1}
          totalPages={1}
          totalCustomers={customers.length}
          pageSize={5}
        />
      </div>
    </div>
  );
}
