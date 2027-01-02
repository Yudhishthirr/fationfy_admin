"use client";

import {
    useQuery,
    useMutation,
    useQueryClient,
} from "@tanstack/react-query";

import { bannerService } from "../services/banner.service";

import type {
    CreateBannerInput,
    UpdateBannerInput,
} from "../types/banner.types";

export const bannerKeys = {
    all: ["banners"] as const,
    lists: () => [...bannerKeys.all, "list"] as const,
    detail: (id: string) => [...bannerKeys.all, "detail", id] as const,
};

// Get all banners
export function useBanners() {
    return useQuery({
        queryKey: bannerKeys.lists(),
        queryFn: bannerService.getBanners,
    });
}

// Get single banner
export function useBanner(id: string) {
    return useQuery({
        queryKey: bannerKeys.detail(id),
        queryFn: () => bannerService.getBannerById(id),
        enabled: !!id,
    });
}

// Create banner
export function useCreateBanner() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: CreateBannerInput) =>
            bannerService.createBanner(payload),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: bannerKeys.all,
            });
        },
    });
}

// Update banner
export function useUpdateBanner() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: string;
            payload: UpdateBannerInput;
        }) => bannerService.updateBanner(id, payload),

        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: bannerKeys.all,
            });

            queryClient.setQueryData(
                bannerKeys.detail(data.id),
                data
            );
        },
    });
}

// Delete banner
export function useDeleteBanner() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: string) =>
            bannerService.deleteBanner(id),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: bannerKeys.all,
            });
        },
    });
}

// Toggle banner status
export function useToggleBannerStatus() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            isActive,
        }: {
            id: string;
            isActive: boolean;
        }) => bannerService.toggleBannerStatus(id, isActive),

        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: bannerKeys.all,
            });

            queryClient.setQueryData(
                bannerKeys.detail(data.id),
                data
            );
        },
    });
}