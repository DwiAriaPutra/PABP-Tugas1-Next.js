"use client";

import { getProductById, Product } from "@/lib/fakestoreApi";
import Image from "next/image";
import { notFound } from "next/navigation";
import { use, useEffect, useState } from "react";
import { useCartStore } from "@/store/cartStore";

interface ProductDetailsPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function ProductDetailsPage({
  params,
}: ProductDetailsPageProps) {
  const { id } = use(params);
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const addToCart = useCartStore((state) => state.addToCart);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const data = await getProductById(parseInt(id));
        setProduct(data);
      } catch (error) {
        console.error("Failed to fetch product:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center p-24">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-blue-500"></div>
        <p className="mt-4 text-xl text-slate-900">Loading product details...</p>
      </div>
    );
  }

  if (!product) {
    notFound();
  }

  return (
    <main className="flex min-h-screen flex-col items-center p-24">
      <div className="flex flex-col md:flex-row gap-8 max-w-4xl w-full bg-white shadow-lg rounded-lg p-8">
        <div className="md:w-1/2 flex justify-center items-center">
          <Image
            src={product.image}
            alt={product.title}
            width={300}
            height={300}
            className="object-contain"
          />
        </div>
        <div className="md:w-1/2">
          <h1 className="text-3xl font-bold mb-4 text-slate-900">{product.title}</h1>
          <p className="text-2xl text-gray-800 mb-4">${product.price.toFixed(2)}</p>
          <p className="text-gray-600 mb-2">{product.category}</p>
          <p className="text-gray-700 leading-relaxed mb-6">
            {product.description}
          </p>
          <div className="flex items-center text-gray-600">
            <span>Rating: {product.rating.rate} / 5</span>
            <span className="ml-2">({product.rating.count} reviews)</span>
          </div>
          <button 
            onClick={() => addToCart(product)}
            className="mt-6 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow hover:bg-blue-700 transition-colors duration-300"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </main>
  );
}
