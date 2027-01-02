export interface Banner {
    id: string;
    title: string;
    eyebrow: string | null;
    subtitle: string | null;
    image_url: string | null;
    button_text: string | null;
    product_id: string | null;
    discount: number | null;
    discount_expires_at: string | null;
    is_active: boolean;
    created_at: string;
}

export interface CreateBannerInput {
    title: string;
    eyebrow?: string | null;
    subtitle?: string | null;
    image_url?: string | null;
    button_text?: string | null;
    product_id?: string | null;
    discount?: number | null;
    discount_expires_at?: string | null;
    is_active?: boolean;
}

export type UpdateBannerInput = Partial<CreateBannerInput>;