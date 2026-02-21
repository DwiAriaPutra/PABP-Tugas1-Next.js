// src/app/products/page.tsx
import { getProducts } from "@/lib/fakestoreApi";
import ProductCard from "@/components/ProductCard";

export default async function ProductsPage() {
  const products = await getProducts(); // Data fetched at build time (SSG)

  return (
    <main className="flex min-h-screen flex-col items-center p-24">
      <h1 className="text-3xl font-bold mb-8 text-slate-900">All Products (SSG)</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
}
