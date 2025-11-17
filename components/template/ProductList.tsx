"use client";

import { useEffect, useMemo, useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { fetchProducts } from "@/redux/productSlice";
import { Box, TextField, MenuItem, Slider, Typography } from "@mui/material";
import Image from "next/image";
import { setSelectedProduct } from "@/redux/productSlice";

export default function ProductList() {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const { items, loading } = useAppSelector((state) => state.products);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  // Price Range State
  const [priceRange, setPriceRange] = useState<number[]>([0, 0]);
  const [minMaxPrice, setMinMaxPrice] = useState<number[]>([0, 0]);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  // When products load → extract min/max price
  useEffect(() => {
    if (items.length > 0) {
      const prices = items.map((p: any) => p.price);
      const min = Math.min(...prices);
      const max = Math.max(...prices);

      setMinMaxPrice([min, max]);
      setPriceRange([min, max]);
    }
  }, [items]);

  // Filtering logic
  const filteredRows = useMemo(() => {
    return items.filter((item: any) => {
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
        {/* Search */}
        <TextField
          label="Search"
          variant="outlined"
          size="small"
          fullWidth
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Category Filter */}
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

        {/* Price Range Slider */}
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

      {/* DataGrid */}
      <DataGrid
        rows={filteredRows}
        columns={columns}
        loading={loading}
        pageSizeOptions={[5, 10]}
        initialState={{
          pagination: { paginationModel: { pageSize: 10 } },
        }}
        onRowClick={(params) => {
       //   dispatch(setSelectedProduct(params.row)); // <-- Dispatch selected product
          router.push(`/dashboard/products/${params.row.id}`); 
        }}
      />
    </Box>
  );
}
