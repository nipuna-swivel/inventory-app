// features/products/services.ts
import { Product } from "@/types/Product";

export const getProducts = async (): Promise<Product[]> => {
  const res = await fetch("/api/products");

  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }

  return res.json();
};

export const getProductById = async (id: number): Promise<Product> => {
  const res = await fetch(`/api/products/${id}`);

  if (!res.ok) {
    throw new Error(`Failed to fetch product with id ${id}`);
  }

  return res.json();
};
