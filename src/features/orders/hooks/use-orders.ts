
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import {
  fetchOrders,
  fetchOrder,
  fetchOrderStats,
  updateOrder,
} from "../services/order.service";

import type {
  OrderFilters,
  UpdateOrderInput,
} from "../types/order.types";

// Fetch paginated orders
export function useOrders(filters: OrderFilters = {}) {
  return useQuery({
    queryKey: ["orders", filters],
    queryFn: () => fetchOrders(filters),
    staleTime: 2 * 60 * 1000,
  });
}

// Fetch single order with items
export function useOrder(orderId: string) {
  return useQuery({
    queryKey: ["order", orderId],
    queryFn: () => fetchOrder(orderId),
    enabled: !!orderId,
  });
}

// Fetch order statistics
export function useOrderStats() {
  return useQuery({
    queryKey: ["order-stats"],
    queryFn: fetchOrderStats,
    staleTime: 2 * 60 * 1000,
  });
}

// Update order or payment status
export function useUpdateOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: UpdateOrderInput) => updateOrder(input),

    onSuccess: (order) => {
      queryClient.invalidateQueries({
        queryKey: ["orders"],
      });

      queryClient.invalidateQueries({
        queryKey: ["order", order.id],
      });

      queryClient.invalidateQueries({
        queryKey: ["order-stats"],
      });
    },
  });
}
