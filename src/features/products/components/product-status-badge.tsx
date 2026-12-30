
import type {
  ProductStatus,
  StockStatus,
} from "../types/product.types";

type BadgeStatus = ProductStatus | StockStatus;

const styles: Record<BadgeStatus, string> = {
  Active: "bg-emerald-50 text-emerald-700",
  Draft: "bg-amber-50 text-amber-700",
  Archived: "bg-neutral-100 text-neutral-600",
  "In Stock": "bg-emerald-50 text-emerald-700",
  "Low Stock": "bg-amber-50 text-amber-700",
  "Out of Stock": "bg-red-50 text-red-700",
};

export function ProductStatusBadge({
  status,
}: {
  status: BadgeStatus;
}) {
  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-semibold ${styles[status]}`}
    >
      {status}
    </span>
  );
}
