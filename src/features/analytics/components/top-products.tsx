
import { Trophy } from "lucide-react";
import type { TopProduct } from "../types/analytics.types";

interface Props {
  products: TopProduct[];
}

export function TopProducts({ products }: Props) {
  return (
    <div className="rounded-xl border bg-card p-5">
      <div className="mb-5">
        <h3 className="font-semibold">Top Selling Products</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Best performing products by sales.
        </p>
      </div>

      <div className="space-y-5">
        {products.map((product, index) => (
          <div
            key={product.id}
            className="flex items-center justify-between gap-3"
          >
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted text-sm font-semibold">
                {index === 0 ? (
                  <Trophy className="h-4 w-4 text-[#A3FF12]" />
                ) : (
                  index + 1
                )}
              </div>

              <div className="min-w-0">
                <p className="truncate text-sm font-medium">
                  {product.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {product.category} · {product.sales} sold
                </p>
              </div>
            </div>

            <p className="shrink-0 text-sm font-semibold">
              ₹{product.revenue.toLocaleString("en-IN")}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
