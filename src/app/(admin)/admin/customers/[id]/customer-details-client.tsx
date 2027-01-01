"use client";

import Link from "next/link";
import {
  ArrowLeft,
  MapPin,
  Package,
  ShoppingBag,
  Clock,
  CheckCircle2,
  UserRound,
} from "lucide-react";

import {
  useCustomer,
  useCustomerOrders,
  useCustomerOrderStats,
} from "@/features/customers/hooks/use-customers";

interface CustomerDetailsClientProps {
  id: string;
}

export default function CustomerDetailsClient({
  id,
}: CustomerDetailsClientProps) {
  const {
    data: customer,
    isLoading: isCustomerLoading,
    isError: isCustomerError,
  } = useCustomer(id);

  const {
    data: orders = [],
    isLoading: isOrdersLoading,
  } = useCustomerOrders(id);

  const {
    data: orderStats,
    isLoading: isStatsLoading,
  } = useCustomerOrderStats(id);

  if (isCustomerLoading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <p className="text-sm text-muted-foreground">
          Loading customer details...
        </p>
      </div>
    );
  }

  if (isCustomerError || !customer) {
    return (
      <div className="space-y-6">
        <Link
          href="/admin/customers"
          className="inline-flex h-9 items-center justify-center rounded-md border border-input bg-background px-3 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Customers
        </Link>

        <div className="rounded-xl border bg-card p-10 text-center">
          <UserRound className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
          <h2 className="font-semibold">Customer not found</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            This customer could not be found or an error occurred.
          </p>
        </div>
      </div>
    );
  }

  const customerName =
    customer.full_name || customer.username || "Unknown Customer";

  const initials = customerName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  const phone = customer.phone || customer.phonenumber || "Not provided";

  const location = [
    customer.city,
    customer.state,
    customer.pincode,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-4">
        <Link
          href="/admin/customers"
          className="inline-flex h-9 items-center justify-center rounded-md border border-input bg-background px-3 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Customers
        </Link>

        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Customer Details
          </h1>
          <p className="text-sm text-muted-foreground">
            View customer information and order history.
          </p>
        </div>
      </div>

      {/* Customer Profile */}
      <div className="rounded-xl border bg-card p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted text-lg font-semibold">
            {customer.avatar_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={customer.avatar_url}
                alt={customerName}
                className="h-full w-full object-cover"
              />
            ) : (
              initials || "U"
            )}
          </div>

          <div className="min-w-0">
            <h2 className="text-xl font-semibold">{customerName}</h2>

            {customer.username && (
              <p className="text-sm text-muted-foreground">
                @{customer.username}
              </p>
            )}

            <p className="mt-1 text-xs text-muted-foreground">
              Customer ID: {customer.id}
            </p>
          </div>
        </div>
      </div>

      {/* Order Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Orders"
          value={
            isStatsLoading
              ? "..."
              : String(orderStats?.totalOrders ?? 0)
          }
          icon={<ShoppingBag className="h-4 w-4" />}
        />

        <StatCard
          title="Total Spent"
          value={
            isStatsLoading
              ? "..."
              : formatCurrency(orderStats?.totalSpent ?? 0)
          }
          icon={<Package className="h-4 w-4" />}
        />

        <StatCard
          title="Pending Orders"
          value={
            isStatsLoading
              ? "..."
              : String(orderStats?.pendingOrders ?? 0)
          }
          icon={<Clock className="h-4 w-4" />}
        />

        <StatCard
          title="Completed Orders"
          value={
            isStatsLoading
              ? "..."
              : String(orderStats?.completedOrders ?? 0)
          }
          icon={<CheckCircle2 className="h-4 w-4" />}
        />
      </div>

      {/* Customer Information */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Personal Information */}
        <div className="rounded-xl border bg-card p-6">
          <div className="mb-5">
            <h3 className="font-semibold">Personal Information</h3>
            <p className="text-sm text-muted-foreground">
              Customer contact details.
            </p>
          </div>

          <div className="space-y-4">
            <Detail
              label="Full Name"
              value={customer.full_name}
            />

            <Detail
              label="Username"
              value={
                customer.username
                  ? `@${customer.username}`
                  : null
              }
            />

            <Detail label="Phone Number" value={phone} />

            <Detail
              label="Role"
              value={customer.role}
            />

            <Detail
              label="Joined Date"
              value={formatDate(customer.created_at)}
            />
          </div>
        </div>

        {/* Address Information */}
        <div className="rounded-xl border bg-card p-6">
          <div className="mb-5">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <h3 className="font-semibold">Address Information</h3>
            </div>

            <p className="text-sm text-muted-foreground">
              Customer delivery address.
            </p>
          </div>

          <div className="space-y-4">
            <Detail
              label="Address"
              value={customer.address}
            />

            <Detail
              label="City"
              value={customer.city}
            />

            <Detail
              label="State"
              value={customer.state}
            />

            <Detail
              label="Pincode"
              value={customer.pincode}
            />

            <Detail
              label="Full Location"
              value={location || null}
            />
          </div>
        </div>
      </div>

      {/* Order History */}
      <div className="rounded-xl border bg-card">
        <div className="border-b p-6">
          <h3 className="font-semibold">Order History</h3>
          <p className="text-sm text-muted-foreground">
            Orders placed by this customer.
          </p>
        </div>

        {isOrdersLoading ? (
          <div className="p-10 text-center text-sm text-muted-foreground">
            Loading orders...
          </div>
        ) : orders.length === 0 ? (
          <div className="p-10 text-center">
            <Package className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
            <p className="font-medium">No orders found</p>
            <p className="mt-1 text-sm text-muted-foreground">
              This customer has not placed any orders yet.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/40 text-left text-muted-foreground">
                  <th className="px-6 py-3 font-medium">Order</th>
                  <th className="px-6 py-3 font-medium">Date</th>
                  <th className="px-6 py-3 font-medium">Items</th>
                  <th className="px-6 py-3 font-medium">Total</th>
                  <th className="px-6 py-3 font-medium">Payment</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                </tr>
              </thead>

              <tbody>
                {orders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-b last:border-0"
                  >
                    <td className="px-6 py-4 font-medium">
                      {order.order_number || order.id.slice(0, 8)}
                    </td>

                    <td className="px-6 py-4 text-muted-foreground">
                      {formatDate(order.created_at)}
                    </td>

                    <td className="px-6 py-4">
                      {order.order_items?.length ?? 0}
                    </td>

                    <td className="px-6 py-4 font-medium">
                      {formatCurrency(order.total)}
                    </td>

                    <td className="px-6 py-4">
                      <span className="capitalize">
                        {order.payment_method}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <StatusBadge status={order.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- Components ---------- */

function StatCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border bg-card p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{title}</p>
        <span className="text-muted-foreground">{icon}</span>
      </div>

      <p className="mt-3 text-2xl font-semibold">{value}</p>
    </div>
  );
}

function Detail({
  label,
  value,
}: {
  label: string;
  value: string | null | undefined;
}) {
  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm font-medium sm:text-right">
        {value || "Not provided"}
      </span>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-800",
    confirmed: "bg-blue-100 text-blue-800",
    processing: "bg-indigo-100 text-indigo-800",
    shipped: "bg-purple-100 text-purple-800",
    delivered: "bg-green-100 text-green-800",
    cancelled: "bg-red-100 text-red-800",
  };

  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium capitalize ${
        styles[status] || "bg-muted text-muted-foreground"
      }`}
    >
      {status}
    </span>
  );
}

/* ---------- Helpers ---------- */

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);
}

function formatDate(date: string | null | undefined) {
  if (!date) return "—";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}