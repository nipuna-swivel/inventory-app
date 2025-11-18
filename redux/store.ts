import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "@/redux/productSlice";
import orderReducer from "@/redux/orderSlice";

export const store = configureStore({
  reducer: {
    products: productsReducer,
    orders: orderReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;