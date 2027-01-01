
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import {
  getCustomers,
  getCustomerById,
  getCustomerStats,
  updateCustomer,
  getCustomerOrders,
  getCustomerOrderStats,
  updateCustomerBlockStatus,
} from "../services/customer.service";

import type {
  CustomerFilters,
  UpdateCustomerInput,
    CustomerOrder,
  CustomerOrderStats,
} from "../types/customer.types";

// Query keys
export const customerKeys = {
  all: ["customers"] as const,

  lists: () => [...customerKeys.all, "list"] as const,

  list: (filters: CustomerFilters) =>
    [...customerKeys.lists(), filters] as const,

  details: () => [...customerKeys.all, "detail"] as const,

  detail: (id: string) =>
    [...customerKeys.details(), id] as const,

  stats: () => [...customerKeys.all, "stats"] as const,

  orders: (id: string) =>
  [...customerKeys.all, "orders", id] as const,

orderStats: (id: string) =>
  [...customerKeys.all, "order-stats", id] as const,


};

// Fetch customers with pagination and filters
export function useCustomers(filters: CustomerFilters = {}) {
  return useQuery({
    queryKey: customerKeys.list(filters),
    queryFn: () => getCustomers(filters),
    staleTime: 5 * 60 * 1000,
  });
}

// Fetch single customer
export function useCustomer(customerId: string) {
  return useQuery({
    queryKey: customerKeys.detail(customerId),
    queryFn: () => getCustomerById(customerId),
    enabled: Boolean(customerId),
    staleTime: 5 * 60 * 1000,
  });
}

// Fetch customer statistics
export function useCustomerStats() {
  return useQuery({
    queryKey: customerKeys.stats(),
    queryFn: getCustomerStats,
    staleTime: 5 * 60 * 1000,
  });
}


// Fetch customer orders
export function useCustomerOrders(customerId: string) {
  return useQuery<CustomerOrder[]>({
    queryKey: customerKeys.orders(customerId),
    queryFn: () => getCustomerOrders(customerId),
    enabled: Boolean(customerId),
    staleTime: 5 * 60 * 1000,
  });
}

// Fetch customer order statistics
export function useCustomerOrderStats(customerId: string) {
  return useQuery<CustomerOrderStats>({
    queryKey: customerKeys.orderStats(customerId),
    queryFn: () => getCustomerOrderStats(customerId),
    enabled: Boolean(customerId),
    staleTime: 5 * 60 * 1000,
  });
}

export function useUpdateCustomerBlockStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      customerId,
      isBlocked,
    }: {
      customerId: string;
      isBlocked: boolean;
    }) => updateCustomerBlockStatus(customerId, isBlocked),

    onSuccess: (_, variables) => {
      // Refresh customer list
      queryClient.invalidateQueries({
        queryKey: customerKeys.lists(),
      });

      // Refresh customer details
      queryClient.invalidateQueries({
        queryKey: customerKeys.detail(variables.customerId),
      });
    },
  });
}

// Update customer profile
export function useUpdateCustomer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      customerId,
      updates,
    }: {
      customerId: string;
      updates: UpdateCustomerInput;
    }) => updateCustomer(customerId, updates),

    onSuccess: (updatedCustomer) => {
      queryClient.invalidateQueries({
        queryKey: customerKeys.all,
      });

      queryClient.setQueryData(
        customerKeys.detail(updatedCustomer.id),
        updatedCustomer
      );
    },
  });

  
}
