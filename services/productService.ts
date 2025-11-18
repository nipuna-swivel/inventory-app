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

export const getupdateProduct = async ({
  id,
  stock,
  active,
}: {
  id: number;
  stock: number;
  active: boolean;
}): Promise<Product> => {
  const res = await fetch(`/api/products/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ stock, active }),
  });
  if (!res.ok) throw new Error("Failed to update product");
  return res.json();
};
