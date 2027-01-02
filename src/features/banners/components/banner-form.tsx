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
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/ui/card";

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

const defaultForm: CreateBannerInput = {
    title: "",
    eyebrow: "",
    subtitle: "",
    image_url: "",
    button_text: "Shop the drop",
    product_id: null,
    discount: null,
    discount_expires_at: null,
    is_active: true,
};

export function BannerForm({
    initialData,
    onSubmit,
    isSubmitting = false,
}: BannerFormProps) {
    const { data: products = [], isLoading: productsLoading } =
        useProducts();

    const [form, setForm] = useState<CreateBannerInput>(defaultForm);

    useEffect(() => {
        if (initialData) {
            setForm({
                title: initialData.title,
                eyebrow: initialData.eyebrow ?? "",
                subtitle: initialData.subtitle ?? "",
                image_url: initialData.image_url ?? "",
                button_text: initialData.button_text ?? "Shop the drop",
                product_id: initialData.product_id,
                discount: initialData.discount,
                discount_expires_at:
                    initialData.discount_expires_at
                        ? initialData.discount_expires_at.slice(0, 16)
                        : null,
                is_active: initialData.is_active,
            });
        }
    }, [initialData]);

    const updateField = <K extends keyof CreateBannerInput>(
        field: K,
        value: CreateBannerInput[K]
    ) => {
        setForm((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        onSubmit({
            ...form,
            title: form.title.trim(),
            product_id: form.product_id || null,
            discount: form.product_id ? form.discount : null,
            discount_expires_at:
                form.product_id && form.discount
                    ? form.discount_expires_at
                        ? new Date(form.discount_expires_at).toISOString()
                        : null
                    : null,
        });
    };

    const selectedProduct = products.find(
        (product) => product.id === form.product_id
    );

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-3">
                {/* Main content */}
                <div className="space-y-6 lg:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Banner information</CardTitle>
                            <CardDescription>
                                Add the content that appears on your storefront banner.
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="space-y-5">
                            <div className="space-y-2">
                                <Label htmlFor="title">
                                    Banner title *
                                </Label>

                                <Input
                                    id="title"
                                    placeholder="Summer collection is here"
                                    value={form.title}
                                    onChange={(e) =>
                                        updateField("title", e.target.value)
                                    }
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="eyebrow">
                                    Eyebrow text
                                </Label>

                                <Input
                                    id="eyebrow"
                                    placeholder="NEW COLLECTION"
                                    value={form.eyebrow ?? ""}
                                    onChange={(e) =>
                                        updateField("eyebrow", e.target.value)
                                    }
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="subtitle">
                                    Subtitle
                                </Label>

                                <Textarea
                                    id="subtitle"
                                    placeholder="Discover our latest collection..."
                                    rows={3}
                                    value={form.subtitle ?? ""}
                                    onChange={(e) =>
                                        updateField("subtitle", e.target.value)
                                    }
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="button_text">
                                    Button text
                                </Label>

                                <Input
                                    id="button_text"
                                    placeholder="Shop the drop"
                                    value={form.button_text ?? ""}
                                    onChange={(e) =>
                                        updateField(
                                            "button_text",
                                            e.target.value
                                        )
                                    }
                                />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Banner image */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Banner image</CardTitle>
                            <CardDescription>
                                Provide the public image URL for your banner.
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="image_url">
                                    Image URL
                                </Label>

                                <Input
                                    id="image_url"
                                    type="url"
                                    placeholder="https://example.com/banner.jpg"
                                    value={form.image_url ?? ""}
                                    onChange={(e) =>
                                        updateField(
                                            "image_url",
                                            e.target.value
                                        )
                                    }
                                />
                            </div>

                            {form.image_url ? (
                                <div className="overflow-hidden rounded-lg border">
                                    <img
                                        src={form.image_url}
                                        alt="Banner preview"
                                        className="h-56 w-full object-cover"
                                    />
                                </div>
                            ) : (
                                <div className="flex h-48 flex-col items-center justify-center gap-2 rounded-lg border border-dashed bg-muted/30 text-muted-foreground">
                                    <ImagePlus className="h-8 w-8" />
                                    <p className="text-sm">
                                        Image preview will appear here
                                    </p>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Status */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Visibility</CardTitle>
                        </CardHeader>

                        <CardContent>
                            <div className="flex items-center justify-between">
                                <div className="space-y-1">
                                    <Label>Active banner</Label>
                                    <p className="text-xs text-muted-foreground">
                                        Show this banner on your storefront.
                                    </p>
                                </div>

                                <Switch
                                    checked={form.is_active ?? true}
                                    onCheckedChange={(checked) =>
                                        updateField("is_active", checked)
                                    }
                                />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Product */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Linked product</CardTitle>
                            <CardDescription>
                                Connect a product to this banner.
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="space-y-4">
                            <Select
                                value={form.product_id ?? "none"}
                                onValueChange={(value) =>
                                    updateField(
                                        "product_id",
                                        value === "none" ? null : value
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

                                    <p className="mt-1 text-xs text-muted-foreground">
                                        ₹{selectedProduct.price}
                                    </p>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Discount */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Product discount</CardTitle>
                            <CardDescription>
                                Discount applies only to the linked product.
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="discount">
                                    Discount percentage
                                </Label>

                                <div className="relative">
                                    <Input
                                        id="discount"
                                        type="number"
                                        min="0"
                                        max="100"
                                        step="0.01"
                                        placeholder="20"
                                        value={form.discount ?? ""}
                                        disabled={!form.product_id}
                                        onChange={(e) =>
                                            updateField(
                                                "discount",
                                                e.target.value === ""
                                                    ? null
                                                    : Number(e.target.value)
                                            )
                                        }
                                    />

                                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                                        %
                                    </span>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="discount_expires_at">
                                    Discount expires at
                                </Label>

                                <Input
                                    id="discount_expires_at"
                                    type="datetime-local"
                                    value={form.discount_expires_at ?? ""}
                                    disabled={
                                        !form.product_id ||
                                        !form.discount
                                    }
                                    onChange={(e) =>
                                        updateField(
                                            "discount_expires_at",
                                            e.target.value || null
                                        )
                                    }
                                />
                            </div>

                            {!form.product_id && (
                                <p className="text-xs text-muted-foreground">
                                    Select a product to enable discount settings.
                                </p>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>

            <div className="flex justify-end gap-3 border-t pt-5">
                <Button
                    type="submit"
                    disabled={
                        isSubmitting ||
                        !form.title.trim() ||
                        (form.discount !== null &&
                            form.discount !== undefined &&
                            (form.discount < 0 || form.discount > 100))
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