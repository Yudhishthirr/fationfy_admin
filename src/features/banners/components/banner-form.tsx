"use client";

import { useEffect, useState } from "react";
import { Loader2, ImagePlus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import { useProducts } from "@/features/products/hooks/use-products";

import type {
    Banner,
    CreateBannerInput,
} from "../types/banner.types";

interface BannerFormProps {
    initialData?: Banner;
    onSubmit: (payload: CreateBannerInput) => void;
    isSubmitting?: boolean;
}

const defaultForm = {
    title: "",
    eyebrow: "",
    subtitle: "",
    image_url: "",
    button_text: "Shop the drop",
    product_id: "",
    discount: "",
    discount_expires_at: "",
    is_active: true,
};

export function BannerForm({
    initialData,
    onSubmit,
    isSubmitting = false,
}: BannerFormProps) {
   const { data: productsResponse, isLoading: productsLoading } =
    useProducts({
        page: 1,
        pageSize: 100,
    });

const products = productsResponse?.data ?? [];
    const [form, setForm] = useState(defaultForm);

    useEffect(() => {
        if (!initialData) {
            setForm(defaultForm);
            return;
        }

        setForm({
            title: initialData.title,
            eyebrow: initialData.eyebrow ?? "",
            subtitle: initialData.subtitle ?? "",
            image_url: initialData.image_url ?? "",
            button_text: initialData.button_text ?? "Shop the drop",
            product_id: initialData.product_id ?? "",
            discount:
                initialData.discount !== null
                    ? String(initialData.discount)
                    : "",
            discount_expires_at:
                initialData.discount_expires_at
                    ? new Date(initialData.discount_expires_at)
                          .toISOString()
                          .slice(0, 16)
                    : "",
            is_active: initialData.is_active ?? true,
        });
    }, [initialData]);

    const updateField = (
        field: keyof typeof defaultForm,
        value: string | boolean
    ) => {
        setForm((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const selectedProduct = products.find(
    (product) => product.id === form.product_id
);

{products.map((product) => (
    <SelectItem key={product.id} value={product.id}>
        {product.name}
    </SelectItem>
))}

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const discount = form.discount
            ? Number(form.discount)
            : null;

        if (!form.title.trim()) return;

        if (
            discount !== null &&
            (!Number.isFinite(discount) ||
                discount < 0 ||
                discount > 100)
        ) {
            return;
        }

        if (
            form.discount_expires_at &&
            discount !== null &&
            new Date(form.discount_expires_at).getTime() <= Date.now()
        ) {
            return;
        }

        onSubmit({
            title: form.title.trim(),
            eyebrow: form.eyebrow || null,
            subtitle: form.subtitle || null,
            image_url: form.image_url || null,
            button_text: form.button_text || "Shop the drop",
            product_id: form.product_id || null,
            discount: form.product_id ? discount : null,
            discount_expires_at:
                form.product_id && discount !== null &&
                form.discount_expires_at
                    ? new Date(
                          form.discount_expires_at
                      ).toISOString()
                    : null,
            is_active: form.is_active,
        });
    };

    const discountValue = Number(form.discount);

    const invalidDiscount =
        form.discount !== "" &&
        (!Number.isFinite(discountValue) ||
            discountValue < 0 ||
            discountValue > 100);

    const invalidExpiry =
        !!form.discount_expires_at &&
        new Date(form.discount_expires_at).getTime() <= Date.now();

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">

                {/* Banner information */}
                <div className="space-y-4">
                    <div className="space-y-2">
                        <Label>Banner title *</Label>
                        <Input
                            placeholder="Summer collection is here"
                            value={form.title}
                            onChange={(e) =>
                                updateField("title", e.target.value)
                            }
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <Label>Eyebrow</Label>
                        <Input
                            placeholder="NEW COLLECTION"
                            value={form.eyebrow}
                            onChange={(e) =>
                                updateField("eyebrow", e.target.value)
                            }
                        />
                    </div>

                    <div className="space-y-2">
                        <Label>Subtitle</Label>
                        <Textarea
                            placeholder="Discover our latest collection..."
                            rows={3}
                            value={form.subtitle}
                            onChange={(e) =>
                                updateField("subtitle", e.target.value)
                            }
                        />
                    </div>

                    <div className="space-y-2">
                        <Label>Button text</Label>
                        <Input
                            value={form.button_text}
                            onChange={(e) =>
                                updateField("button_text", e.target.value)
                            }
                        />
                    </div>

                    {/* Image */}
                    <div className="space-y-2">
                        <Label>Banner image URL</Label>
                        <Input
                            type="url"
                            placeholder="https://example.com/banner.jpg"
                            value={form.image_url}
                            onChange={(e) =>
                                updateField("image_url", e.target.value)
                            }
                        />

                        {form.image_url ? (
                            <img
                                src={form.image_url}
                                alt="Banner preview"
                                className="h-40 w-full rounded-lg border object-cover"
                            />
                        ) : (
                            <div className="flex h-40 flex-col items-center justify-center gap-2 rounded-lg border border-dashed text-muted-foreground">
                                <ImagePlus className="h-7 w-7" />
                                <span className="text-xs">
                                    Image preview
                                </span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Product and discount */}
                <div className="space-y-5">
                    <div className="space-y-2">
                        <Label>Linked product</Label>

                        <Select
                            value={form.product_id || "none"}
                            onValueChange={(value) =>
                                updateField(
                                    "product_id",
                                    value === "none" ? "" : value
                                )
                            }
                            disabled={productsLoading}
                        >
                            <SelectTrigger>
                                <SelectValue
                                    placeholder={
                                        productsLoading
                                            ? "Loading products..."
                                            : "Select product"
                                    }
                                />
                            </SelectTrigger>

                            <SelectContent>
                                <SelectItem value="none">
                                    No product
                                </SelectItem>

                                {products.map((product) => (
                                    <SelectItem
                                        key={product.id}
                                        value={product.id}
                                    >
                                        {product.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>

                        {selectedProduct && (
                            <div className="rounded-lg border p-3">
                                <p className="text-sm font-medium">
                                    {selectedProduct.name}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    ₹{selectedProduct.price}
                                </p>
                            </div>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label>Discount percentage</Label>
                        <div className="relative">
                            <Input
                                type="number"
                                min="0"
                                max="100"
                                step="0.01"
                                placeholder="20"
                                value={form.discount}
                                disabled={!form.product_id}
                                onChange={(e) =>
                                    updateField("discount", e.target.value)
                                }
                            />
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                                %
                            </span>
                        </div>

                        {invalidDiscount && (
                            <p className="text-xs text-destructive">
                                Discount must be between 0 and 100.
                            </p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label>Discount expiry</Label>
                        <Input
                            type="datetime-local"
                            value={form.discount_expires_at}
                            disabled={!form.product_id || !form.discount}
                            onChange={(e) =>
                                updateField(
                                    "discount_expires_at",
                                    e.target.value
                                )
                            }
                        />

                        {invalidExpiry && (
                            <p className="text-xs text-destructive">
                                Expiry must be in the future.
                            </p>
                        )}
                    </div>

                    {/* Status */}
                    <div className="flex items-center justify-between rounded-lg border p-4">
                        <div>
                            <Label>Active banner</Label>
                            <p className="text-xs text-muted-foreground">
                                Show banner on storefront.
                            </p>
                        </div>

                        <Switch
                            checked={form.is_active}
                            onCheckedChange={(checked) =>
                                updateField("is_active", checked)
                            }
                        />
                    </div>
                </div>
            </div>

            <div className="flex justify-end border-t pt-4">
                <Button
                    type="submit"
                    disabled={
                        isSubmitting ||
                        !form.title.trim() ||
                        invalidDiscount ||
                        invalidExpiry
                    }
                    className="bg-[#A3FF12] text-black hover:bg-[#91e600]"
                >
                    {isSubmitting && (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    )}

                    {initialData ? "Update banner" : "Create banner"}
                </Button>
            </div>
        </form>
    );
}