
import { OrdersHeader } from "@/features/orders/components/orders-header";
import { OrdersStats } from "@/features/orders/components/orders-stats";
import { OrdersTable } from "@/features/orders/components/orders-table";

export default function OrdersPage() {
  return (
    <div className="space-y-6">
      <OrdersHeader />
      <OrdersStats />
      <OrdersTable />
    </div>
  );
}
