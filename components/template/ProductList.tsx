"use client";
import React from 'react'
import { useAppDispatch, useAppSelector } from "@/redux/hooks";



function ProductList() {
  const dispatch = useAppDispatch();
const products = useAppSelector((state) => state.products.items);
console.log("store value",products)
  return (
    <div>ProductList</div>
  )
}

export default ProductList