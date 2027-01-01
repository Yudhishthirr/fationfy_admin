
export function DashboardHeader() {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-neutral-500">
          A clear view of your store's pulse.
        </p>
      </div>

      <div className="rounded-lg border border-[#E5E7E0] bg-white px-4 py-2 text-xs font-medium">
        Last 30 days
      </div>
    </div>
  );
}
