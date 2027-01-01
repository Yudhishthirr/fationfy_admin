import { createClient } from "@/lib/supabase/client";

const supabase = createClient();

import type {
  Product,
  CreateProductInput,
  UpdateProductInput,
  ProductFilters,
  PaginatedProducts,
  Category,
  CreateCategoryInput,
} from "../types/product.types";

const PRODUCTS_TABLE = "products";


function generateSlug(name: string) {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}


export const productService = {
  async getProducts(
    filters: ProductFilters = {}
  ): Promise<PaginatedProducts> {
    const {
      page = 1,
      pageSize = 10,
      search,
      categoryId,
      is_active,
    } = filters;

    let query = supabase
      .from(PRODUCTS_TABLE)
      .select("*", { count: "exact" });

    if (search?.trim()) {
      const term = search.trim().replace(/[%_,]/g, "");
      query = query.or(
        `name.ilike.%${term}%,slug.ilike.%${term}%`
      );
    }

    if (categoryId) {
      query = query.eq("category_id", categoryId);
    }

    if (is_active !== undefined) {
      query = query.eq("is_active", is_active);
    }

    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    const { data, error, count } = await query
      .order("created_at", { ascending: false })
      .range(from, to);

    if (error) throw error;

    const total = count ?? 0;

    return {
      data: (data ?? []) as Product[],
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize),
    };
  },

  async getProductById(id: string): Promise<Product> {
    const { data, error } = await supabase
      .from(PRODUCTS_TABLE)
      .select("*")
      .eq("id", id)
      .single();

    if (error) throw error;

    return data as Product;
  },

  async createProduct(
    payload: CreateProductInput
  ): Promise<Product> {
    const { data, error } = await supabase
      .from(PRODUCTS_TABLE)
      .insert(payload)
      .select()
      .single();

    if (error) throw error;

    return data as Product;
  },

  async updateProduct(
    id: string,
    payload: UpdateProductInput
  ): Promise<Product> {
    const { data, error } = await supabase
      .from(PRODUCTS_TABLE)
      .update(payload)
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;

    return data as Product;
  },

  async deleteProduct(id: string): Promise<void> {
    const { error } = await supabase
      .from(PRODUCTS_TABLE)
      .delete()
      .eq("id", id);

    if (error) throw error;
  },


  async getCategories() {
    const supabase = createClient();

    const { data, error } = await supabase
      .from("categories")
      .select("id, name, slug, is_active")
      // .eq("is_active", true)
      .order("name");

    if (error) {
      console.error("Categories error:", error);
      throw error;
    }

    return data ?? [];
  },


  async uploadProductImage(file: File): Promise<string> {
    const supabase = createClient();

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      throw new Error("Only JPG, PNG and WEBP images are allowed.");
    }

    if (file.size > 5 * 1024 * 1024) {
      throw new Error("Image size must be less than 5 MB.");
    }

    const extension = file.name.split(".").pop()?.toLowerCase() || "jpg";

    const filePath = `products/${crypto.randomUUID()}.${extension}`;

    const { error } = await supabase.storage
      .from("nove_products")
      .upload(filePath, file, {
        cacheControl: "3600",
        upsert: false,
        contentType: file.type,
      });

    if (error) throw error;

    const { data } = supabase.storage
      .from("nove_products")
      .getPublicUrl(filePath);

    return data.publicUrl;
  },

  async getProductStats() {
    const [totalResult, activeResult, inactiveResult, productsResult] =
      await Promise.all([
        supabase
          .from(PRODUCTS_TABLE)
          .select("id", { count: "exact", head: true }),

        supabase
          .from(PRODUCTS_TABLE)
          .select("id", { count: "exact", head: true })
          .eq("is_active", true),

        supabase
          .from(PRODUCTS_TABLE)
          .select("id", { count: "exact", head: true })
          .eq("is_active", false),

        supabase
          .from(PRODUCTS_TABLE)
          .select("price, compare_at_price"),
      ]);

    if (totalResult.error) throw totalResult.error;
    if (activeResult.error) throw activeResult.error;
    if (inactiveResult.error) throw inactiveResult.error;
    if (productsResult.error) throw productsResult.error;

    const discounted = (productsResult.data ?? []).filter(
      (product) =>
        product.compare_at_price != null &&
        product.compare_at_price > product.price
    ).length;

    return {
      total: totalResult.count ?? 0,
      active: activeResult.count ?? 0,
      inactive: inactiveResult.count ?? 0,
      discounted,
    };
  },


  async createCategory(input: CreateCategoryInput) {

    const name = input.name.trim();
    const slug = generateSlug(name);

    if (!name) {
      throw new Error("Category name is required.");
    }

    if (!slug) {
      throw new Error("Please enter a valid category name.");
    }

    const { data, error } = await supabase
      .from("categories")
      .insert({
        name,
        slug,
        image_url: input.image_url?.trim() || null,
        is_active: input.is_active,
      })
      .select("*")
      .single();

    if (error) throw error;

    return data as Category;

  }



};
