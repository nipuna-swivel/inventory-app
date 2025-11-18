"use client";

import { useEffect, useMemo, useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { fetchProducts, Product } from "@/redux/productSlice";
import {
  Box,
  TextField,
  MenuItem,
  Slider,
  Typography,
  Snackbar,
  Alert,
} from "@mui/material";
import Image from "next/image";

export default function ProductList() {
  const dispatch = useAppDispatch();
  const router = useRouter();

  // Get items, loading, error, message from Redux
  const { items, loading, error, message } = useAppSelector(
    (state) => state.products
  );

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const [priceRange, setPriceRange] = useState<number[]>([0, 0]);
  const [minMaxPrice, setMinMaxPrice] = useState<number[]>([0, 0]);

  // Snackbar state
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarContent, setSnackbarContent] = useState({
    text: "",
    severity: "success" as "success" | "error",
  });

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  // Update min/max price when items load
  useEffect(() => {
    if (items.length > 0) {
      const prices = items.map((p: Product) => p.price);
      setMinMaxPrice([Math.min(...prices), Math.max(...prices)]);
      setPriceRange([Math.min(...prices), Math.max(...prices)]);
    }
  }, [items]);

  // Listen for Redux messages/errors to show Snackbar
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

  // Filtering logic
  const filteredRows = useMemo(() => {
    return items.filter((item: Product) => {
      const matchesSearch = item.name
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesCategory = category ? item.category === category : true;
      const matchesPrice =
        item.price >= priceRange[0] && item.price <= priceRange[1];
      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [items, search, category, priceRange]);

  const columns = [
    { field: "id", headerName: "ID", width: 80 },
    {
      field: "image",
      headerName: "Image",
      width: 120,
      renderCell: (params: any) => (
        <Image
          src={params.value}
          alt="img"
          width={60}
          height={60}
          style={{ borderRadius: 8 }}
        />
      ),
    },
    { field: "name", headerName: "Product Name", width: 180 },
    { field: "price", headerName: "Price (Rs)", width: 120 },
    { field: "stock", headerName: "Stock", width: 120 },
    { field: "category", headerName: "Category", width: 150 },
    { field: "rating", headerName: "Rating", width: 120 },
  ];

  return (
    <Box sx={{ height: 700, p: 3 }}>
      {/* Filters Section */}
      <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
        <TextField
          label="Search"
          variant="outlined"
          size="small"
          fullWidth
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <TextField
          label="Category"
          select
          variant="outlined"
          size="small"
          sx={{ width: 200 }}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <MenuItem value="">All</MenuItem>
          <MenuItem value="Electronics">Electronics</MenuItem>
          <MenuItem value="Furniture">Furniture</MenuItem>
          <MenuItem value="Accessories">Accessories</MenuItem>
        </TextField>
        <Box sx={{ width: 300 }}>
          <Typography sx={{ mb: 1, fontSize: 14 }}>Price Range (Rs)</Typography>
          <Slider
            value={priceRange}
            onChange={(_, value) => setPriceRange(value as number[])}
            valueLabelDisplay="auto"
            min={minMaxPrice[0]}
            max={minMaxPrice[1]}
            step={500}
          />
          <Typography fontSize={12}>
            Rs {priceRange[0]} - Rs {priceRange[1]}
          </Typography>
        </Box>
      </Box>

      <DataGrid
        rows={filteredRows}
        columns={columns}
        loading={loading}
        pageSizeOptions={[5, 10]}
        initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
        onRowClick={(params) =>
          router.push(`/dashboard/products/${params.row.id}`)
        }
      />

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
