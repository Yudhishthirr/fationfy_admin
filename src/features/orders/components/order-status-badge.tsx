
import type {
  OrderStatus,
  PaymentStatus,
} from "../types/order.types";

type Status = OrderStatus | PaymentStatus;

const statusStyles: Record<Status, string> = {
  Pending: "bg-amber-50 text-amber-700",
  Confirmed: "bg-sky-50 text-sky-700",
  Processing: "bg-blue-50 text-blue-700",
  Shipped: "bg-violet-50 text-violet-700",
  Delivered: "bg-emerald-50 text-emerald-700",
  Cancelled: "bg-red-50 text-red-700",
  Paid: "bg-emerald-50 text-emerald-700",
  Failed: "bg-red-50 text-red-700",
  Refunded: "bg-violet-50 text-violet-700",
};

export function OrderStatusBadge({
  status,
}: {
  status: Status;
}) {
  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-semibold ${statusStyles[status]}`}
    >
      {status}
    </span>
  );
}
