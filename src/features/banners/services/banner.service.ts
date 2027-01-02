// import { getSupabaseClient } from "@/lib/supabase";
import { createClient as getSupabaseClient } from "@/lib/supabase/client";
import type {
    Banner,
    CreateBannerInput,
    UpdateBannerInput,
} from "../types/banner.types";

const TABLE = "banners";

export const bannerService = {
    // Get all banners
    async getBanners(): Promise<Banner[]> {
        const supabase = getSupabaseClient();

        const { data, error } = await supabase
            .from(TABLE)
            .select("*")
            .order("created_at", { ascending: false });

        if (error) throw error;

        return data ?? [];
    },

    // Get banner by ID
    async getBannerById(id: string): Promise<Banner> {
        const supabase = getSupabaseClient();

        const { data, error } = await supabase
            .from(TABLE)
            .select("*")
            .eq("id", id)
            .single();

        if (error) throw error;

        return data;
    },

    // Create banner
    async createBanner(
        payload: CreateBannerInput
    ): Promise<Banner> {
        const supabase = getSupabaseClient();

        const { data, error } = await supabase
            .from(TABLE)
            .insert(payload)
            .select()
            .single();

        if (error) throw error;

        return data;
    },

    // Update banner
    async updateBanner(
        id: string,
        payload: UpdateBannerInput
    ): Promise<Banner> {
        const supabase = getSupabaseClient();

        const { data, error } = await supabase
            .from(TABLE)
            .update(payload)
            .eq("id", id)
            .select()
            .single();

        if (error) throw error;

        return data;
    },

    // Delete banner
    async deleteBanner(id: string): Promise<void> {
        const supabase = getSupabaseClient();

        const { data, error } = await supabase
            .from(TABLE)
            .delete()
            .eq("id", id)
            .select("id");

        if (error) {
            console.error("Error deleting banner:", error);
            throw error;
        }

        if (!data || data.length === 0) {
            throw new Error(
                "Banner was not deleted. Check your Supabase DELETE RLS policy."
            );
        }

        console.log("Banner deleted successfully:", data[0].id);
    },

   // Toggle banner status
async toggleBannerStatus(
    id: string,
    isActive: boolean
): Promise<Banner> {
    const supabase = getSupabaseClient();

    const { data, error } = await supabase
        .from(TABLE)
        .update({
            is_active: isActive,
        })
        .eq("id", id)
        .select("*")
        .single();

    if (error) {
        console.error("Error updating banner status:", error);
        throw error;
    }

    if (!data) {
        throw new Error("Banner status could not be updated.");
    }

    console.log(
        `Banner ${id} status updated to:`,
        isActive ? "Active" : "Inactive"
    );

    return data;
},
};