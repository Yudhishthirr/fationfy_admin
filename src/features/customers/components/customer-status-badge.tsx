
import { cn } from "@/lib/utils";
import type { CustomerStatus } from "../types/customer.types";

interface Props {
  status: CustomerStatus;
}

const styles: Record<CustomerStatus, string> = {
  active: "bg-green-500/10 text-green-600",
  inactive: "bg-muted text-muted-foreground",
  blocked: "bg-red-500/10 text-red-600",
};

export function CustomerStatusBadge({ status }: Props) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium capitalize",
        styles[status]
      )}
    >
      {status}
    </span>
  );
}
