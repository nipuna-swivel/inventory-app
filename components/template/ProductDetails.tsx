"use client";

import { useState, useEffect } from "react";
import {
  Box,
  Typography,
  CircularProgress,
  TextField,
  Switch,
  FormControlLabel,
  Snackbar,
  Alert,
} from "@mui/material";
import Image from "next/image";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { updateProductById } from "@/redux/productSlice";
import debounce from "lodash.debounce";
import { Product } from "@/types/Product";

interface ProductDetailsProps {
  product: Product | null;
  loading: boolean;
}

export default function ProductDetails({
  product,
  loading,
}: ProductDetailsProps) {
  const dispatch = useAppDispatch();
  const { error, message } = useAppSelector((state) => state.products);

  const [stock, setStock] = useState(product?.stock || 0);
  const [isActive, setIsActive] = useState(product?.active || false);
  const [updating, setUpdating] = useState(false);

  // Snackbar state
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarContent, setSnackbarContent] = useState({
    text: "",
    severity: "success" as "success" | "error",
  });

  useEffect(() => {
    if (product) {
      setStock(product.stock);
      setIsActive(product.active);
    }
  }, [product]);

  // Debounce stock updates to avoid too many requests
  const debouncedUpdateStock = debounce((value: number) => {
    setUpdating(true);
    dispatch(
      updateProductById({ id: product.id, stock: value, active: isActive })
    ).finally(() => setUpdating(false));
  }, 500);

  const handleStockChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value);
    setStock(value);
    debouncedUpdateStock(value);
  };

  const handleToggleActive = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.checked;
    setIsActive(value);
    setUpdating(true);
    dispatch(
      updateProductById({ id: product.id, stock, active: value })
    ).finally(() => setUpdating(false));
  };

  // Snackbar messages
  useEffect(() => {
    if (error) {
      setSnackbarContent({ text: error, severity: "error" });
      setOpenSnackbar(true);
    } else if (message) {
      setSnackbarContent({ text: message, severity: "success" });
      setOpenSnackbar(true);
    }
  }, [error, message]);

  const handleCloseSnackbar = () => {
    setOpenSnackbar(false);
  };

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

      <Box sx={{ display: "flex", alignItems: "center", gap: 2, mt: 1 }}>
        <TextField
          label="Stock"
          type="number"
          value={stock}
          onChange={handleStockChange}
        />
        {updating && <CircularProgress size={24} />}
      </Box>

      <FormControlLabel
        control={
          <Switch
            checked={isActive}
            onChange={handleToggleActive}
            color="primary"
          />
        }
        label={isActive ? "Active" : "Inactive"}
        sx={{ mt: 1 }}
      />

      <Typography>Category: {product.category}</Typography>
      <Typography>Rating: {product.rating}</Typography>
      <Typography mt={2}>{product.description}</Typography>

      {/* Snackbar */}
      <Snackbar
        open={openSnackbar}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbarContent.severity}
          sx={{ width: "100%" }}
        >
          {snackbarContent.text}
        </Alert>
      </Snackbar>
    </Box>
  );
}
