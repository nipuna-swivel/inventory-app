import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export interface Order {
  id: number;
  customer: string;
  total: number;
  status: "Pending" | "Shipped" | "Delivered" | "Cancelled";
  createdAt: string;
}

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
export const fetchOrders = createAsyncThunk(
  "orders/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch("/api/order"); // Replace with your endpoint
      if (!res.ok) throw new Error("Failed to fetch orders");
      return await res.json();
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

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
