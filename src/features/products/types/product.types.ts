
export interface Product {
  id: string;
  category_id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  compare_at_price: number | null;
  image_url: string;
  is_active: boolean;
  created_at: string;
  sizes: string[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  isactive: boolean;
}

export interface CreateProductInput {
  category_id: string;
  name: string;
  slug: string;
  description?: string | null;
  price: number;
  compare_at_price?: number | null;
  image_url: string;
  is_active?: boolean;
  sizes: string[];
}

export type UpdateProductInput = Partial<CreateProductInput>;

export interface ProductFilters {
  page?: number;
  pageSize?: number;
  search?: string;
  categoryId?: string;
  is_active?: boolean;
}

export interface PaginatedProducts {
  data: Product[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}



export interface Category {
  id: string;
  name: string;
  slug: string;
  image_url: string | null;
  is_active: boolean | null;
  created_at: string | null;
}

export interface CreateCategoryInput {
  name: string;
  image_url?: string | null;
  is_active: boolean;
}
