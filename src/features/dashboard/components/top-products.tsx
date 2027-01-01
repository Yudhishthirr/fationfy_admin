
import type { TopProduct } from "../types/dashboard.types";

interface Props {
  products: TopProduct[];
}

export function TopProducts({ products }: Props) {
  return (
    <section className="rounded-xl border border-[#E5E7E0] bg-white p-5">
      <h2 className="font-semibold">Top products</h2>
      <p className="mt-1 text-xs text-neutral-400">
        Best sellers in the last 30 days.
      </p>

      {products.length === 0 ? (
        <div className="flex h-28 items-center justify-center text-sm text-neutral-400">
          No product sales yet.
        </div>
      ) : (
        <div className="mt-5 space-y-4">
          {products.map((product, index) => (
            <div
              key={product.product_name}
              className="flex items-center justify-between gap-3"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-xs font-semibold">
                  {index + 1}
                </span>

                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">
                    {product.product_name}
                  </p>
                  <p className="text-xs text-neutral-400">
                    {product.quantity} sold
                  </p>
                </div>
              </div>

              <span className="shrink-0 text-xs font-semibold">
                {formatCurrency(product.revenue)}
              </span>
            </div>
          ))}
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
