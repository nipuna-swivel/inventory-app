"use client";
import { Box, Typography, CircularProgress } from "@mui/material";
import Image from "next/image";

export default function ProductDetails({ product, loading }: any) {
  if (loading) return <CircularProgress />;
  if (!product) return <Typography>No product found</Typography>;

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4">{product.name}</Typography>
      <Image
        src={product.image}
        alt={product.name}
        width={300}
        height={300}
        style={{ borderRadius: 8 }}
      />
      <Typography mt={2}>Price: Rs {product.price}</Typography>
      <Typography>Stock: {product.stock}</Typography>
      <Typography>Category: {product.category}</Typography>
      <Typography>Rating: {product.rating}</Typography>
      <Typography mt={2}>{product.description}</Typography>
    </Box>
  );
}
