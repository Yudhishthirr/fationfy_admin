
import Link from "next/link";
import type { RecentOrder } from "../types/dashboard.types";

interface Props {
  orders: RecentOrder[];
}

const statusStyles: Record<string, string> = {
  pending: "bg-amber-50 text-amber-700",
  confirmed: "bg-blue-50 text-blue-700",
  processing: "bg-indigo-50 text-indigo-700",
  shipped: "bg-purple-50 text-purple-700",
  delivered: "bg-green-50 text-green-700",
  cancelled: "bg-red-50 text-red-700",
};

export function RecentOrders({ orders }: Props) {
  return (
    <section className="rounded-xl border border-[#E5E7E0] bg-white p-5">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold">Recent orders</h2>
        <Link
          href="/admin/orders"
          className="text-xs font-medium text-neutral-500 hover:text-black"
        >
          View all →
        </Link>
      </div>

      <p className="mt-1 text-xs text-neutral-400">
        Latest orders from your store.
      </p>

      {orders.length === 0 ? (
        <div className="flex h-40 items-center justify-center text-sm text-neutral-400">
          No recent orders.
        </div>
      ) : (
        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b text-neutral-400">
                <th className="pb-3 font-medium">Order</th>
                <th className="pb-3 font-medium">Customer</th>
                <th className="pb-3 font-medium">Total</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b last:border-0">
                  <td className="py-3 font-medium">
                    <Link
                      href={`/admin/orders/${order.id}`}
                      className="hover:underline"
                    >
                      #{order.order_number}
                    </Link>
                  </td>

                  <td className="py-3">{order.customer_name}</td>

                  <td className="py-3 font-medium">
                    {formatCurrency(order.total)}
                  </td>

                  <td className="py-3">
                    <span
                      className={`rounded-full px-2 py-1 capitalize ${
                        statusStyles[order.status] ||
                        "bg-neutral-100 text-neutral-700"
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}
