"use client";

import {
  Box,
  TextField,
  MenuItem,
  Slider,
  Typography,
  FormLabel,
  FormHelperText,
} from "@mui/material";
import { useEffect, useState } from "react";

export default function ProductFilters({
  items,
  onFilterChange,
}: {
  items: any[];
  onFilterChange: (filters: {
    search: string;
    category: string;
    priceRange: number[];
  }) => void;
}) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [priceRange, setPriceRange] = useState<number[]>([0, 0]);
  const [minMax, setMinMax] = useState<number[]>([0, 0]);

  // Set min/max price when items change
  useEffect(() => {
    if (items.length > 0) {
      const prices = items.map((p) => p.price);
      const min = Math.min(...prices);
      const max = Math.max(...prices);
      setMinMax([min, max]);
      setPriceRange([min, max]);
    }
  }, [items]);

  // Notify parent
  useEffect(() => {
    onFilterChange({ search, category, priceRange });
  }, [search, category, priceRange, onFilterChange]);

  return (
    <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
      {/* Search */}
      <TextField
        label="Search"
        variant="outlined"
        size="small"
        sx={{ width: "50%" }}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Category */}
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

      {/* Price Slider */}
      <Box sx={{ width: 300 }}>
        <FormLabel sx={{ fontSize: 14, mb: 1 }}>Price Range (Rs)</FormLabel>

        <Slider
          value={priceRange}
          onChange={(_, val) => setPriceRange(val as number[])}
          valueLabelDisplay="auto"
          min={minMax[0]}
          max={minMax[1]}
          step={500}
        />

        <FormHelperText sx={{ fontSize: 12, mt: 0.5 }}>
          Rs {priceRange[0]} - Rs {priceRange[1]}
        </FormHelperText>
      </Box>
    </Box>
  );
}
