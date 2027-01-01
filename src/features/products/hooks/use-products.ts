
"use client";

import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { productService, } from "../services/product.service";

import type {
  ProductFilters,
  CreateProductInput,
  UpdateProductInput,
  CreateCategoryInput,
} from "../types/product.types";

// Query Keys
export const productKeys = {
  all: ["products"] as const,

  lists: () => [...productKeys.all, "list"] as const,

  list: (filters: ProductFilters) =>
    [...productKeys.lists(), filters] as const,

  details: () => [...productKeys.all, "detail"] as const,

  detail: (id: string) =>
    [...productKeys.details(), id] as const,
};

// Fetch all products
export function useProducts(filters: ProductFilters = {}) {
  return useQuery({
    queryKey: productKeys.list(filters),
    queryFn: () => productService.getProducts(filters),
  });
}

// Fetch single product
export function useProduct(id: string) {
  return useQuery({
    queryKey: productKeys.detail(id),
    queryFn: () => productService.getProductById(id),
    enabled: Boolean(id),
  });
}

// Create product
export function useCreateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateProductInput) =>
      productService.createProduct(payload),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: productKeys.all,
      });
    },
  });
}

// Update product
export function useUpdateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: UpdateProductInput;
    }) => productService.updateProduct(id, payload),

    onSuccess: (product) => {
      queryClient.invalidateQueries({
        queryKey: productKeys.all,
      });

      queryClient.setQueryData(
        productKeys.detail(product.id),
        product
      );
    },
  });
}


export function useProductStats() {
  return useQuery({
    queryKey: [...productKeys.all, "stats"],
    queryFn: () => productService.getProductStats(),
  });
}


export function useCategories() {
  return useQuery({
    queryKey: ["categories", "is_active"],
    queryFn: () => productService.getCategories(),
    staleTime: 5 * 60 * 1000,
  });
}


// Delete product
export function useDeleteProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) =>
      productService.deleteProduct(id),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: productKeys.all,
      });
    },
  });
}

export const categoryKeys = {
  all: ["categories"] as const,
  lists: () => [...categoryKeys.all, "list"] as const,
};

export function useCreateCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateCategoryInput) =>
      productService.createCategory(input),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: categoryKeys.all,
      });
    },
  });
}
