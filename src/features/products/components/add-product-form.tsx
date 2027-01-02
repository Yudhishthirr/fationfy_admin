
"use client";

import { useEffect, useState } from "react";
import { ImagePlus, X, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import {
    useCategories,
    useCreateProduct,
} from "../hooks/use-products";

import { productService } from "../services/product.service";

interface AddProductFormProps {
    onSuccess: () => void;
}

export function AddProductForm({ onSuccess }: AddProductFormProps) {
    const { data: categories, isLoading: categoriesLoading } =
        useCategories();



    const createProduct = useCreateProduct();

    const [form, setForm] = useState({
        name: "",
        slug: "",
        category_id: "",
        description: "",
        price: "",
        compare_at_price: "",
        sizes: [] as string[],
    });
    const [sizeInput, setSizeInput] = useState("");
    const [image, setImage] = useState<File | null>(null);
    const [preview, setPreview] = useState("");
    const [isActive, setIsActive] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");
    const [isUploading, setIsUploading] = useState(false);

    // Manage image preview URL
    useEffect(() => {
        if (!image) {
            setPreview("");
            return;
        }

        const objectUrl = URL.createObjectURL(image);
        setPreview(objectUrl);

        return () => URL.revokeObjectURL(objectUrl);
    }, [image]);

    const updateField = (
        field: keyof typeof form,
        value: string
    ) => {
        setForm((prev) => ({ ...prev, [field]: value }));
    };

    const generateSlug = (value: string) =>
        value
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "");

    const handleImageChange = (file?: File) => {
        setErrorMessage("");

        if (!file) return;

        if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
            setErrorMessage("Only JPG, PNG and WEBP images are allowed.");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setErrorMessage("Image size must be less than 5 MB.");
            return;
        }

        setImage(file);
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setErrorMessage("");
        console.log("Form data:", form);

        //  const sizes = form.sizes
        //     .split(",")
        //     .map((size) => size.trim().toUpperCase())
        //     .filter(Boolean);

        // console.log("Converted sizes:", sizes);

        if (!form.name.trim() || !form.category_id) {
            setErrorMessage("Product name and category are required.");
            return;
        }

        if (!form.slug.trim()) {
            setErrorMessage("Product slug is required.");
            return;
        }

        if (!image) {
            setErrorMessage("Please select a product image.");
            return;
        }

        const price = Number(form.price);

        const compareAtPrice =
            form.compare_at_price.trim() === ""
                ? null
                : Number(form.compare_at_price);

        if (!form.price.trim() || !Number.isFinite(price) || price < 0) {
            setErrorMessage("Please enter a valid selling price.");
            return;
        }

        if (
            compareAtPrice !== null &&
            (!Number.isFinite(compareAtPrice) || compareAtPrice <= price)
        ) {
            setErrorMessage(
                "Compare-at price must be greater than selling price."
            );
            return;
        }

       

        try {
            setIsUploading(true);

            // 1. Upload image to Supabase Storage
            const imageUrl = await productService.uploadProductImage(image);

            // 2. Save product and image URL in database
              await createProduct.mutateAsync({
                name: form.name.trim(),
                slug: form.slug.trim(),
                category_id: form.category_id,
                description: form.description.trim() || null,
                price,
                compare_at_price: compareAtPrice,
                image_url: imageUrl,
                is_active: isActive,
                sizes: form.sizes
              });

            // 3. Close popup
            onSuccess();
        } catch (error) {
            console.error("Error creating product:", error);
            setErrorMessage(
                error instanceof Error
                    ? error.message
                    : "Failed to create product."
            );
        } finally {
            setIsUploading(false);
        }
    };

    const isPending = isUploading || createProduct.isPending;

    return (
        <form onSubmit={handleSubmit} className="space-y-5">

            {/* Product name */}
            <div className="space-y-2">
                <Label>Product name *</Label>
                <Input
                    placeholder="Enter product name"
                    value={form.name}
                    onChange={(e) => {
                        const name = e.target.value;

                        setForm((prev) => ({
                            ...prev,
                            name,
                            slug: generateSlug(name),
                        }));
                    }}
                    required
                />
            </div>

            {/* Slug */}
            <div className="space-y-2">
                <Label>Product slug *</Label>
                <Input
                    value={form.slug}
                    onChange={(e) => updateField("slug", e.target.value)}
                    placeholder="product-slug"
                    required
                />
            </div>

            {/* Category */}
            <div className="space-y-2">
                <Label>Category *</Label>

                <Select
                    value={form.category_id}
                    onValueChange={(value) =>
                        updateField("category_id", value)
                    }
                    disabled={categoriesLoading}
                >
                    <SelectTrigger className="w-full">
                        <SelectValue
                            placeholder={
                                categoriesLoading
                                    ? "Loading categories..."
                                    : "Select category"
                            }
                        />
                    </SelectTrigger>

                    <SelectContent>
                        {categories?.map((category) => (
                            <SelectItem key={category.id} value={category.id}>
                                {category.name}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            {/* Description */}
            <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                    placeholder="Describe your product..."
                    rows={3}
                    value={form.description}
                    onChange={(e) =>
                        updateField("description", e.target.value)
                    }
                />
            </div>

            {/* Prices */}
            <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                    <Label>Selling price (₹) *</Label>
                    <Input
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="999"
                        value={form.price}
                        onChange={(e) =>
                            updateField("price", e.target.value)
                        }
                        required
                    />
                </div>

                <div className="space-y-2">
                    <Label>Compare at (₹)</Label>
                    <Input
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="1499"
                        value={form.compare_at_price}
                        onChange={(e) =>
                            updateField("compare_at_price", e.target.value)
                        }
                    />
                </div>
            </div>

            {/* Product image */}
            <div className="space-y-2">
                <Label>Product image *</Label>

                {preview ? (
                    <div className="relative overflow-hidden rounded-xl border border-[#E5E7E0]">
                        <img
                            src={preview}
                            alt="Product preview"
                            className="h-48 w-full object-contain bg-[#FAFAF8]"
                        />

                        <button
                            type="button"
                            onClick={() => setImage(null)}
                            className="absolute right-2 top-2 rounded-full bg-white p-2 shadow"
                            aria-label="Remove image"
                        >
                            <X size={16} />
                        </button>
                    </div>
                ) : (
                    <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-[#D5D8CE] bg-[#FAFAF8] p-8 transition hover:bg-[#F3F4EF]">
                        <ImagePlus size={30} className="text-neutral-400" />

                        <span className="text-xs font-semibold">
                            Click to upload product image
                        </span>

                        <span className="text-[10px] text-neutral-400">
                            JPG, PNG or WEBP · Maximum 5 MB
                        </span>

                        <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            className="hidden"
                            onChange={(e) =>
                                handleImageChange(e.target.files?.[0])
                            }
                        />
                    </label>
                )}

                {preview && (
                    <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-neutral-500 hover:text-black">
                        <ImagePlus size={14} />
                        Replace image

                        <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            className="hidden"
                            onChange={(e) =>
                                handleImageChange(e.target.files?.[0])
                            }
                        />
                    </label>
                )}
            </div>

            {/* Sizes */}
            <div className="space-y-2">
                <Label>Available sizes</Label>
                <Input
                    placeholder="S, M, L, XL, XXL"
                    value={form.sizes}
                    onChange={(e) =>
                        updateField("sizes", e.target.value)
                    }
                />
                <p className="text-[11px] text-neutral-400">
                    Separate sizes using commas.
                </p>
            </div>

            {/* Publish */}
            <div className="flex items-center justify-between rounded-lg border border-[#E5E7E0] p-3">
                <div>
                    <p className="text-sm font-medium">Publish product</p>
                    <p className="text-xs text-neutral-400">
                        Make this product available in your store.
                    </p>
                </div>

                <input
                    type="checkbox"
                    checked={isActive}
                    onChange={(e) => setIsActive(e.target.checked)}
                    className="h-4 w-4 accent-[#A3FF12]"
                />
            </div>

            {/* Error */}
            {errorMessage && (
                <p className="rounded-lg bg-red-50 p-3 text-xs text-red-600">
                    {errorMessage}
                </p>
            )}

            {/* Submit */}
            <div className="flex justify-end border-t border-[#E5E7E0] pt-4">
                <Button
                    type="submit"
                    disabled={isPending || categoriesLoading}
                    className="bg-[#A3FF12] text-[#171717] hover:bg-[#91E600]"
                >
                    {isPending && (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    )}

                    {isUploading
                        ? "Uploading image..."
                        : createProduct.isPending
                            ? "Creating product..."
                            : "Create product"}
                </Button>
            </div>
        </form>
    );
}
