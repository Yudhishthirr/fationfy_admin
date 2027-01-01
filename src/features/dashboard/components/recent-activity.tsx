
import { ShoppingBag, UserRound } from "lucide-react";
import type { RecentActivity } from "../types/dashboard.types";

interface Props {
  activities: RecentActivity[];
}

export function RecentActivityFeed({ activities }: Props) {
  return (
    <section className="rounded-xl border border-[#E5E7E0] bg-white p-5">
      <h2 className="font-semibold">Recent activity</h2>

      {activities.length === 0 ? (
        <div className="flex h-24 items-center justify-center text-sm text-neutral-400">
          No recent activity.
        </div>
      ) : (
        <div className="mt-4 space-y-4">
          {activities.map((activity) => {
            const Icon =
              activity.type === "order" ? ShoppingBag : UserRound;

            return (
              <div key={activity.id} className="flex items-start gap-3">
                <div className="rounded-lg bg-neutral-100 p-2">
                  <Icon className="h-4 w-4 text-neutral-600" />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-semibold">
                    {activity.title}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-neutral-500">
                    {activity.description}
                  </p>
                  <p className="mt-1 text-[10px] text-neutral-400">
                    {formatDate(activity.created_at)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

function formatDate(value: string | null) {
  if (!value) return "—";

  return new Date(value).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });
}
