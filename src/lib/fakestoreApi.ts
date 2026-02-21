// src/lib/fakestoreApi.ts

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

export async function getProducts(): Promise<Product[]> {
  const res = await fetch("https://fakestoreapi.com/products", { cache: "no-store" });
  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }
  return res.json();
}

export async function getProductById(id: number): Promise<Product | null> {
  const res = await fetch(`https://fakestoreapi.com/products/${id}`, { cache: "no-store" });
  
  if (!res.ok) {
    return null;
  }

  const text = await res.text();
  if (!text || text === "null") {
    return null;
  }

  try {
    return JSON.parse(text);
  } catch (e) {
    console.error("JSON parse error:", e);
    return null;
  }
}