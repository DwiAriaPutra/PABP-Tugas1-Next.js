"use client"; // This component needs client-side interactivity

import Image from "next/image";
import Link from 'next/link'
import { Product } from "@/lib/fakestoreApi";
import { useCartStore } from "@/store/cartStore";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const addToCart = useCartStore((state) => state.addToCart);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent navigation if button is somehow triggering it
    addToCart(product);
  };

  return (
    <div className="group bg-white border border-gray-100 p-5 rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between h-full">
      <Link href={`/products/${product.id}`} className="block">
        <div className="relative overflow-hidden rounded-xl mb-6 bg-gray-50 aspect-square flex items-center justify-center p-4">
          <Image
            src={product.image}
            alt={product.title}
            width={200}
            height={200}
            className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500"
          />
        </div>
        <div className="mb-4">
          <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-1">{product.category}</p>
          <h3 className="text-base font-bold text-gray-800 mb-2 line-clamp-2 h-12 leading-tight">{product.title}</h3>
          <p className="text-xl font-black text-gray-900">${product.price.toFixed(2)}</p>
        </div>
      </Link>
      <button
        onClick={handleAddToCart}
        className="mt-auto w-full bg-blue-600 text-white py-3 px-4 rounded-xl font-bold hover:bg-blue-700 active:scale-95 transition-all duration-200 shadow-md hover:shadow-blue-200"
      >
        Add to Cart
      </button>
    </div>
  );
}
