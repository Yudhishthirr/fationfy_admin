
import { ProductsHeader } from "@/features/products/components/products-header";
import { ProductsStats } from "@/features/products/components/products-stats";
import { ProductsTable } from "@/features/products/components/products-table";

export default function ProductsPage() {
  return (
    <>
     <ProductsHeader/>
     
      <ProductsStats />
      <ProductsTable />
   </>
  );
}
