import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { Order } from "@/types/Order";
import { getOrders } from "@/services/orderService";

interface OrderState {
  items: Order[];
  loading: boolean;
  error: string | null;
  message: string | null;
}

const initialState: OrderState = {
  items: [],
  loading: false,
  error: null,
  message: null,
};

// Fetch orders

export const fetchOrders = createAsyncThunk("orders/fetchAll", getOrders);

const orderSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        state.message = "Orders fetched successfully!";
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default orderSlice.reducer;
