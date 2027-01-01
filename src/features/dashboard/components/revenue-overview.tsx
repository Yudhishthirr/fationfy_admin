
import type { RevenuePoint } from "../types/dashboard.types";

interface Props {
  data: RevenuePoint[];
}

export function RevenueOverview({ data }: Props) {
  const maxRevenue = Math.max(
    ...data.map((item) => item.revenue),
    1
  );

  const totalRevenue = data.reduce(
    (sum, item) => sum + item.revenue,
    0
  );

  return (
    <section className="min-h-[300px] rounded-xl border border-[#E5E7E0] bg-white p-5">
      <h2 className="font-semibold">Revenue overview</h2>
      <p className="mt-1 text-xs text-neutral-400">
        Paid revenue over the last 30 days
      </p>

      <h3 className="mt-4 text-2xl font-bold">
        {formatCurrency(totalRevenue)}
      </h3>

      <div className="mt-6 flex h-[160px] items-end gap-1.5 overflow-hidden">
        {data.map((item) => {
          const height = (item.revenue / maxRevenue) * 100;

          return (
            <div
              key={item.date}
              title={`${item.date}: ${formatCurrency(item.revenue)}`}
              className="group flex h-full min-w-0 flex-1 items-end"
            >
              <div
                className="w-full rounded-t-sm bg-[#A3FF12] transition-opacity hover:opacity-70"
                style={{
                  height: `${Math.max(height, item.revenue > 0 ? 3 : 0)}%`,
                }}
              />
            </div>
          );
        })}
      </div>

      <div className="mt-3 flex justify-between text-[10px] text-neutral-400">
        <span>
          {data[0]?.date
            ? formatShortDate(data[0].date)
            : "—"}
        </span>
        <span>
          {data[data.length - 1]?.date
            ? formatShortDate(data[data.length - 1].date)
            : "—"}
        </span>
      </div>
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

function formatShortDate(value: string) {
  return new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  });
}
