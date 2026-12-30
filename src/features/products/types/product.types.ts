
export type ProductStatus = "Active" | "Draft" | "Archived";

export type StockStatus = "In Stock" | "Low Stock" | "Out of Stock";

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  compareAtPrice?: number;
  stock: number;
  status: ProductStatus;
  featured: boolean;
  image?: string;
  createdAt: string;
}

export interface ProductFilters {
  search: string;
  category: string;
  status: string;
  stockStatus: string;
}
