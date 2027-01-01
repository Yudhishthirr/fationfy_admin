
import type { OrderStatusData } from "../types/dashboard.types";

interface Props {
  data: OrderStatusData[];
}

const statusColors: Record<string, string> = {
  delivered: "#277B45",
  processing: "#577C8B",
  pending: "#A17B20",
  confirmed: "#64748b",
  shipped: "#7c3aed",
  cancelled: "#B84949",
};

export function OrderStatus({ data }: Props) {
  const total = data.reduce((sum, item) => sum + item.count, 0);

  return (
    <section className="min-h-[300px] rounded-xl border border-[#E5E7E0] bg-white p-5">
      <h2 className="font-semibold">Order status</h2>
      <p className="mt-1 text-xs text-neutral-400">
        {total.toLocaleString("en-IN")} orders in the last 30 days
      </p>

      {data.length === 0 ? (
        <div className="mt-16 text-center text-sm text-neutral-400">
          No orders found.
        </div>
      ) : (
        <div className="mt-8 space-y-5">
          {data.map((item) => {
            const color = statusColors[item.status] || "#737373";
            const percentage =
              total > 0 ? (item.count / total) * 100 : 0;

            return (
              <div key={item.status}>
                <div className="mb-2 flex justify-between text-xs">
                  <span className="capitalize">{item.status}</span>
                  <span className="font-semibold">{item.count}</span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-neutral-100">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${percentage}%`,
                      backgroundColor: color,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
