
"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { useCreateCategory } from "@/features/products/hooks/use-products";

interface AddCategoryFormProps {
  onSuccess: () => void;
}

export function AddCategoryForm({
  onSuccess,
}: AddCategoryFormProps) {
  const [name, setName] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [isActive, setIsActive] = useState(true);

  const createCategoryMutation = useCreateCategory();

  const slug = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim()) return;

    createCategoryMutation.mutate(
      {
        name: name.trim(),
        image_url: imageUrl.trim() || null,
        is_active: isActive,
      },
      {
        onSuccess: () => {
          setName("");
          setImageUrl("");
          setIsActive(true);
          onSuccess();
        },
      }
    );
  };

  const errorMessage = createCategoryMutation.error?.message;

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Category Name */}
      <div className="space-y-2">
        <Label htmlFor="category-name">
          Category name <span className="text-destructive">*</span>
        </Label>

        <Input
          id="category-name"
          placeholder="e.g. Men's Clothing"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          maxLength={100}
        />
      </div>

      {/* Slug Preview */}
      <div className="space-y-2">
        <Label htmlFor="category-slug">Slug</Label>

        <Input
          id="category-slug"
          value={slug}
          placeholder="category-slug"
          readOnly
          className="bg-muted"
        />

        <p className="text-xs text-muted-foreground">
          Automatically generated from the category name.
        </p>
      </div>

      {/* Category Image */}
      <div className="space-y-2">
        <Label htmlFor="category-image">Image URL</Label>

        <Input
          id="category-image"
          type="url"
          placeholder="https://example.com/category.jpg"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
        />

        <p className="text-xs text-muted-foreground">
          Optional. Provide an image URL for this category.
        </p>
      </div>

      {/* Active Status */}
      <div className="flex items-center justify-between rounded-lg border p-4">
        <div className="space-y-1">
          <Label htmlFor="category-active">Active category</Label>
          <p className="text-xs text-muted-foreground">
            Active categories can be displayed in your store.
          </p>
        </div>

        <input
          id="category-active"
          type="checkbox"
          checked={isActive}
          onChange={(e) => setIsActive(e.target.checked)}
          className="h-4 w-4 cursor-pointer accent-[#A3FF12]"
        />
      </div>

      {/* Error */}
      {errorMessage && (
        <p className="text-sm text-destructive">
          {errorMessage.includes("categories_slug_key")
            ? "This category already exists."
            : errorMessage}
        </p>
      )}

      {/* Submit */}
      <div className="flex justify-end gap-2 border-t pt-4">
        <Button
          type="submit"
          disabled={!name.trim() || createCategoryMutation.isPending}
          className="bg-[#A3FF12] text-[#171717] hover:bg-[#91E600]"
        >
          {createCategoryMutation.isPending && (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          )}

          {createCategoryMutation.isPending
            ? "Creating..."
            : "Create Category"}
        </Button>
      </div>
    </form>
  );
}
