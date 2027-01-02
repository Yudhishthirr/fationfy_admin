"use client";
import { createClient as getSupabaseClient } from "@/lib/supabase/client";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
    ImageIcon,
    Plus,
    Loader2,
    Megaphone,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

import {
    useBanners,
    useDeleteBanner,
    useToggleBannerStatus,
} from "../hooks/use-banners";

import { useCreateBanner } from "../hooks/use-banners";
import { BannerForm } from "./banner-form";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";



import type { Banner, CreateBannerInput } from "../types/banner.types";

import {
    bannerColumns,
    BannerRowActions,
} from "./banner-columns";

import { BannerFilters } from "./banner-filters";
import { DeleteBannerDialog } from "./delete-banner-dialog";

export function BannerTable() {
    const router = useRouter();

    const { data: banners = [], isLoading, isError, error } =
        useBanners();

    const deleteMutation = useDeleteBanner();
    const toggleMutation = useToggleBannerStatus();

    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");

    const [selectedBanner, setSelectedBanner] =
        useState<Banner | null>(null);

    const [deleteOpen, setDeleteOpen] = useState(false);
    const [createOpen, setCreateOpen] = useState(false);

const createMutation = useCreateBanner();

const handleCreateBanner = (payload: CreateBannerInput) => {
  createMutation.mutate(payload, {
    onSuccess: () => {
      setCreateOpen(false);
    },
  });
};

    const filteredBanners = useMemo(() => {
        return banners.filter((banner) => {
            const matchesSearch =
                banner.title
                    .toLowerCase()
                    .includes(search.toLowerCase()) ||
                (banner.eyebrow ?? "")
                    .toLowerCase()
                    .includes(search.toLowerCase());

            const matchesStatus =
                status === "all" ||
                (status === "active" && banner.is_active) ||
                (status === "inactive" && !banner.is_active);

            return matchesSearch && matchesStatus;
        });
    }, [banners, search, status]);

    const handleDelete = () => {
        if (!selectedBanner) return;

        deleteMutation.mutate(selectedBanner.id, {
            onSuccess: () => {
                setDeleteOpen(false);
                setSelectedBanner(null);
            },
        });
    };

    const handleToggle = (banner: Banner) => {
        toggleMutation.mutate({
            id: banner.id,
            isActive: !banner.is_active,
        });
    };

    const handleEdit = (banner: Banner) => {
        router.push(`/admin/marketing/banners/${banner.id}`);
    };

    if (isLoading) {
        return (
            <div className="flex min-h-[300px] items-center justify-center">
                <Loader2 className="h-7 w-7 animate-spin text-muted-foreground" />
            </div>
        );
    }

    if (isError) {
        return (
            <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-sm text-red-700">
                Failed to load banners: {error.message}
            </div>
        );
    }

    return (
        <div className="space-y-5">
            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h2 className="text-xl font-semibold">
                        All banners
                    </h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Manage your storefront promotional banners.
                    </p>
                </div>

              <Button
  onClick={() => setCreateOpen(true)}
  className="bg-[#A3FF12] text-black hover:bg-[#91e600]"
>
  <Plus className="mr-2 h-4 w-4" />
  Create banner
</Button>
            </div>

            {/* Filters */}
            <BannerFilters
                search={search}
                status={status}
                onSearchChange={setSearch}
                onStatusChange={setStatus}
            />

            {/* Table */}
            <div className="overflow-hidden rounded-xl border bg-white">
                <Table>
                    <TableHeader>
                        <TableRow>
                            {bannerColumns.map((column) => (
                                <TableHead key={column.key}>
                                    {column.label}
                                </TableHead>
                            ))}

                            <TableHead className="text-right">
                                Actions
                            </TableHead>
                        </TableRow>
                    </TableHeader>

                    <TableBody>
                        {filteredBanners.length === 0 ? (
                            <TableRow>
                                <TableCell
                                    colSpan={bannerColumns.length + 1}
                                    className="h-48 text-center"
                                >
                                    <div className="flex flex-col items-center gap-2">
                                        <Megaphone className="h-8 w-8 text-muted-foreground" />

                                        <p className="font-medium">
                                            No banners found
                                        </p>

                                        <p className="text-sm text-muted-foreground">
                                            Try changing your filters or create a new banner.
                                        </p>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ) : (
                            filteredBanners.map((banner) => (
                                <TableRow key={banner.id}>
                                    {/* Banner */}
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-14 w-20 shrink-0 items-center justify-center overflow-hidden rounded-md border bg-muted">
                                                {banner.image_url ? (
                                                    <img
                                                        src={banner.image_url}
                                                        alt={banner.title}
                                                        className="h-full w-full object-cover"
                                                    />
                                                ) : (
                                                    <ImageIcon className="h-5 w-5 text-muted-foreground" />
                                                )}
                                            </div>

                                            <div className="min-w-0">
                                                <p className="max-w-[220px] truncate font-medium">
                                                    {banner.title}
                                                </p>

                                                <p className="mt-1 max-w-[220px] truncate text-xs text-muted-foreground">
                                                    {banner.eyebrow || "No eyebrow"}
                                                </p>
                                            </div>
                                        </div>
                                    </TableCell>

                                    {/* Product */}
                                    <TableCell>
                                        {banner.product_id ? (
                                            <span className="text-sm">
                                                Product linked
                                            </span>
                                        ) : (
                                            <span className="text-sm text-muted-foreground">
                                                No product
                                            </span>
                                        )}
                                    </TableCell>

                                    {/* Discount */}
                                    <TableCell>
                                        {banner.discount ? (
                                            <div>
                                                <Badge variant="secondary">
                                                    {banner.discount}% OFF
                                                </Badge>

                                                {banner.discount_expires_at && (
                                                    <p className="mt-1 text-xs text-muted-foreground">
                                                        Expires{" "}
                                                        {new Date(
                                                            banner.discount_expires_at
                                                        ).toLocaleDateString()}
                                                    </p>
                                                )}
                                            </div>
                                        ) : (
                                            <span className="text-sm text-muted-foreground">
                                                —
                                            </span>
                                        )}
                                    </TableCell>

                                    {/* Status */}
                                    <TableCell>
                                        <Badge
                                            variant={
                                                banner.is_active
                                                    ? "default"
                                                    : "secondary"
                                            }
                                            className={
                                                banner.is_active
                                                    ? "bg-green-100 text-green-700 hover:bg-green-100"
                                                    : ""
                                            }
                                        >
                                            {banner.is_active
                                                ? "Active"
                                                : "Inactive"}
                                        </Badge>
                                    </TableCell>

                                    {/* Created */}
                                    <TableCell>
                                        <span className="text-sm text-muted-foreground">
                                            {new Date(
                                                banner.created_at
                                            ).toLocaleDateString()}
                                        </span>
                                    </TableCell>

                                    {/* Actions */}
                                    <TableCell className="text-right">
                                        <BannerRowActions
                                            banner={banner}
                                            onEdit={handleEdit}
                                            onDelete={(item) => {
                                                setSelectedBanner(item);
                                                setDeleteOpen(true);
                                            }}
                                            onToggle={handleToggle}
                                        />
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>

            {/* Footer */}
            <div className="text-sm text-muted-foreground">
                Showing {filteredBanners.length} of {banners.length} banners
            </div>

<Dialog open={createOpen} onOpenChange={setCreateOpen}>
  <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
    <DialogHeader>
      <DialogTitle>Create banner</DialogTitle>
      <DialogDescription>
        Create a promotional banner for your storefront.
      </DialogDescription>
    </DialogHeader>

    <BannerForm
      onSubmit={handleCreateBanner}
      isSubmitting={createMutation.isPending}
    />
  </DialogContent>
</Dialog>

            {/* Delete confirmation */}
            <DeleteBannerDialog
                open={deleteOpen}
                onOpenChange={setDeleteOpen}
                bannerTitle={selectedBanner?.title}
                isDeleting={deleteMutation.isPending}
                onConfirm={handleDelete}
            />
        </div>
    );
}