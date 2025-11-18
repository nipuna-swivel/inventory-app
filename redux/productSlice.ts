import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { Product } from "@/types/Product";
import { getProducts, getProductById } from "@/services/productService";


interface ProductState {
  items: Product[];
  selectedProduct: Product | null;
  loading: boolean;
  error: string | null;
  message: string | null;
}

const initialState: ProductState = {
  items: [],
  selectedProduct: null,
  loading: false,
  error: null,
  message: null,
};


export const fetchProducts = createAsyncThunk('products/fetchAll', getProducts);
export const fetchProductById = createAsyncThunk('products/fetchById', getProductById);

export const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
   
  },

  extraReducers: (builder) => {
    // ---- Fetch all ----
    builder.addCase(fetchProducts.pending, (state) => {
      state.loading = true;
      state.error = null;
    });

    builder.addCase(fetchProducts.fulfilled, (state, action) => {
      state.loading = false;
      state.items = action.payload;
      state.message = "Products loaded successfully!";
    });

    builder.addCase(fetchProducts.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // ---- Fetch by ID ----
    builder.addCase(fetchProductById.pending, (state) => {
      state.loading = true;
      state.selectedProduct = null;
      state.error = null;
    });

    builder.addCase(fetchProductById.fulfilled, (state, action) => {
      state.loading = false;
      state.selectedProduct = action.payload;
      state.message = "Product loaded successfully!";
    });

    builder.addCase(fetchProductById.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
      state.selectedProduct = null;
    });
  },
});
//export const { setSelectedProduct } = productsSlice.actions;
export default productsSlice.reducer;
