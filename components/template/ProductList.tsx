"use client";

import { useEffect, useMemo, useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { fetchProducts } from "@/redux/productSlice";
import { Product } from "@/types/Product";
import { Box } from "@mui/material";
import Image from "next/image";
import ProductFilters from "../molecule/ProductFilters";
import { useToast } from "@/hooks/useToast";

export default function ProductList() {
  const dispatch = useAppDispatch();
  const router = useRouter();
   const { Toast } = useToast((state) => state.products);

  const { items, loading, } = useAppSelector(
    (state) => state.products
  );

  // Filters from reusable component
  const [filters, setFilters] = useState({
    search: "",
    category: "",
    priceRange: [0, 0],
  });



  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);




  // Filtering logic using reusable filter values
  const filteredRows = useMemo(() => {
    return items.filter((item: Product) => {
      const matchSearch = item.name
        .toLowerCase()
        .includes(filters.search.toLowerCase());

      const matchCategory = filters.category
        ? item.category === filters.category
        : true;

      const matchPrice =
        item.price >= filters.priceRange[0] &&
        item.price <= filters.priceRange[1];

      return matchSearch && matchCategory && matchPrice;
    });
  }, [items, filters]);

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
   
      <ProductFilters items={items} onFilterChange={setFilters} />

      {/* Product Table */}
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

       <Toast />
    </Box>
  );
}
