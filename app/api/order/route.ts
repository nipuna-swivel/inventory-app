import { NextResponse } from "next/server";

// Mock order data
const orders = [
  {
    id: 1,
    customer: "John Doe",
    total: 120.5,
    status: "Pending",
    createdAt: "2025-11-18T09:30:00Z",
  },
  {
    id: 2,
    customer: "Jane Smith",
    total: 75.0,
    status: "Shipped",
    createdAt: "2025-11-17T14:15:00Z",
  },
  {
    id: 3,
    customer: "Bob Johnson",
    total: 200.99,
    status: "Delivered",
    createdAt: "2025-11-16T18:45:00Z",
  },
  {
    id: 4,
    customer: "Alice Brown",
    total: 50,
    status: "Cancelled",
    createdAt: "2025-11-15T11:00:00Z",
  },
];

export const GET = async () => {
  return NextResponse.json(orders);
};
