import type { Metadata } from "next";

import { BannerTable } from "@/features/banners/components/banner-table";

export const metadata: Metadata = {
    title: "Banners | Fantionfy Admin",
    description: "Manage storefront promotional banners.",
};

export default function BannersPage() {
    return (
        <div className="space-y-6 p-6">
            {/* Page Header */}
            <div>
                <h1 className="text-2xl font-semibold tracking-tight">
                    Banners
                </h1>

                <p className="mt-1 text-sm text-muted-foreground">
                    Manage promotional banners, linked products and discounts.
                </p>
            </div>

            {/* Banner Management */}
            <BannerTable />
        </div>
    );
}