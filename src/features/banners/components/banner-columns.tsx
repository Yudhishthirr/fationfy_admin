"use client";

import {
    MoreHorizontal,
    Pencil,
    Trash2,
    Eye,
    EyeOff,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import type { Banner } from "../types/banner.types";

interface BannerRowActionsProps {
    banner: Banner;
    onEdit: (banner: Banner) => void;
    onDelete: (banner: Banner) => void;
    onToggle: (banner: Banner) => void;
}

export const bannerColumns = [
    { key: "banner", label: "Banner" },
    { key: "product", label: "Linked product" },
    { key: "discount", label: "Discount" },
    { key: "status", label: "Status" },
    { key: "created_at", label: "Created" },
];

export function BannerRowActions({
    banner,
    onEdit,
    onDelete,
    onToggle,
}: BannerRowActionsProps) {
    return (
        <DropdownMenu>
          <DropdownMenuTrigger
    className="inline-flex h-9 w-9 items-center justify-center rounded-md hover:bg-muted transition-colors"
    aria-label="Open banner actions"
>
    <MoreHorizontal className="h-4 w-4" />
</DropdownMenuTrigger>

            <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => onEdit(banner)}>
                    <Pencil className="mr-2 h-4 w-4" />
                    Edit banner
                </DropdownMenuItem>

                <DropdownMenuItem onClick={() => onToggle(banner)}>
                    {banner.is_active ? (
                        <>
                            <EyeOff className="mr-2 h-4 w-4" />
                            Deactivate
                        </>
                    ) : (
                        <>
                            <Eye className="mr-2 h-4 w-4" />
                            Activate
                        </>
                    )}
                </DropdownMenuItem>

                <DropdownMenuSeparator />

                <DropdownMenuItem
                    onClick={() => onDelete(banner)}
                    className="text-red-600 focus:text-red-600"
                >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete banner
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}