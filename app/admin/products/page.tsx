import { ButtonLink } from "@/components/ui/Button";
import { ProductsTable } from "@/components/admin/ProductsTable";
import { getProducts } from "@/lib/data";

export default async function AdminProductsPage() {
  const products = await getProducts();
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-3xl">Products</h1>
        <ButtonLink href="/admin/products/new" size="sm">
          Add Product
        </ButtonLink>
      </div>
      <ProductsTable products={products} />
    </div>
  );
}
