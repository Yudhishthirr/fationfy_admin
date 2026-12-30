import {
  TrendingUp,
  ShoppingBag,
  Package,
  Users,
  Clock3,
  AlertTriangle,
  ArrowUpRight,
} from "lucide-react";

const stats = [
  {
    title: "Total revenue",
    value: "$84,280",
    growth: "+28%",
    icon: TrendingUp,
  },
  {
    title: "Total orders",
    value: "1,248",
    growth: "+12%",
    icon: ShoppingBag,
  },
  {
    title: "Products",
    value: "486",
    growth: "+8%",
    icon: Package,
  },
  {
    title: "Customers",
    value: "3,842",
    growth: "+16%",
    icon: Users,
  },
  {
    title: "Pending orders",
    value: "24",
    growth: "12 due today",
    icon: Clock3,
  },
  {
    title: "Low stock",
    value: "11",
    growth: "4 critical",
    icon: AlertTriangle,
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            A clear view of your store's pulse.
          </p>
        </div>

        <button className="rounded-lg border border-[#E5E7E0] bg-white px-4 py-2 text-xs font-medium">
          Last 30 days
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-xl border border-[#E5E7E0] bg-white p-4"
            >
              <div className="mb-4 flex items-center justify-between">
                <p className="text-[11px] text-neutral-500">
                  {stat.title}
                </p>
                <Icon size={15} className="text-neutral-400" />
              </div>

              <h2 className="text-2xl font-bold tracking-tight">
                {stat.value}
              </h2>

              <span
                className={`mt-2 inline-flex rounded-full px-2 py-1 text-[10px] font-medium ${
                  index > 3
                    ? "bg-amber-50 text-amber-700"
                    : "bg-[#A3FF12]/20 text-neutral-800"
                }`}
              >
                {index < 4 && <ArrowUpRight size={11} />}
                {stat.growth}
              </span>
            </div>
          );
        })}
      </div>

      {/* Analytics placeholder */}
      <div className="grid gap-4 xl:grid-cols-[1.6fr_1fr]">
        <section className="min-h-[300px] rounded-xl border border-[#E5E7E0] bg-white p-5">
          <h2 className="font-semibold">Revenue overview</h2>
          <p className="mt-1 text-xs text-neutral-400">
            Revenue and orders performance
          </p>

          <div className="flex h-[220px] items-center justify-center text-sm text-neutral-400">
            Revenue chart will be added next.
          </div>
        </section>

        <section className="min-h-[300px] rounded-xl border border-[#E5E7E0] bg-white p-5">
          <h2 className="font-semibold">Order status</h2>
          <p className="mt-1 text-xs text-neutral-400">
            1,248 orders this month
          </p>

          <div className="mt-8 space-y-5">
            {[
              ["Completed", 836, "#277B45"],
              ["Processing", 214, "#577C8B"],
              ["Pending", 142, "#A17B20"],
              ["Cancelled", 56, "#B84949"],
            ].map(([name, value, color]) => (
              <div key={name.toString()}>
                <div className="mb-2 flex justify-between text-xs">
                  <span>{name}</span>
                  <span className="font-semibold">{value}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-neutral-100">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${(Number(value) / 1248) * 100}%`,
                      backgroundColor: color.toString(),
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Lower dashboard sections */}
      <div className="grid gap-4 xl:grid-cols-[1.6fr_1fr]">
        <section className="rounded-xl border border-[#E5E7E0] bg-white p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Recent orders</h2>
            <button className="text-xs font-medium text-neutral-500 hover:text-black">
              View all →
            </button>
          </div>
          <p className="mt-1 text-xs text-neutral-400">
            Latest activity from your store.
          </p>
          <div className="flex h-48 items-center justify-center text-sm text-neutral-400">
            Orders table will be added next.
          </div>
        </section>

        <div className="space-y-4">
          <section className="rounded-xl border border-[#E5E7E0] bg-white p-5">
            <h2 className="font-semibold">Top products</h2>
            <div className="flex h-28 items-center justify-center text-sm text-neutral-400">
              Product list will be added next.
            </div>
          </section>

          <section className="rounded-xl border border-[#E5E7E0] bg-white p-5">
            <h2 className="font-semibold">Recent activity</h2>
            <div className="flex h-24 items-center justify-center text-sm text-neutral-400">
              Activity feed will be added next.
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}