"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { fetchProductById } from "@/redux/productSlice";
import ProductDetails from "@/components/template/ProductDetails";

export default function ProductDetailPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const pathname = usePathname(); // e.g., "/dashboard/products/3"
  const productId = Number(pathname.split("/").pop());

  const { selectedProduct, loading } = useAppSelector((state) => state.products);

  useEffect(() => {
    if (!productId) {
      router.push("/dashboard/products");
      return;
    }
    dispatch(fetchProductById(productId));
  }, [dispatch, productId, router]);

  return <ProductDetails product={selectedProduct} loading={loading} />;
}

