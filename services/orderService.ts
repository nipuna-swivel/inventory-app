import { Order } from "@/types/Order";

export const getOrders = async (): Promise<Order[]> => {
  const res = await fetch("/api/order");

  if (!res.ok) {
    throw new Error("Failed to fetch orders");
  }

  return res.json();
};