
import { useQuery } from "@tanstack/react-query";
import { getDashboardData } from "../services/dashboard.service";

export const dashboardKeys = {
  all: ["dashboard"] as const,
  overview: () => [...dashboardKeys.all, "overview"] as const,
};

export function useDashboard() {
  return useQuery({
    queryKey: dashboardKeys.overview(),
    queryFn: getDashboardData,
    staleTime: 60 * 1000,
    refetchInterval: 60 * 1000,
  });
}
