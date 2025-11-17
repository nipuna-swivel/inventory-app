import { NextResponse } from "next/server";

export const GET = async () => {
  const products = [
    {
      id: 1,
      name: "Mechanical Keyboard",
      price: 4500,
      stock: 12,
      category: "Electronics",
      rating: 4.5,
      image: "https://via.placeholder.com/150?text=Keyboard",
      description: "High-quality mechanical keyboard with blue switches and RGB lighting."
    },
    {
      id: 2,
      name: "Wireless Mouse",
      price: 2500,
      stock: 33,
      category: "Electronics",
      rating: 4.2,
      image: "https://via.placeholder.com/150?text=Mouse",
      description: "Ergonomic wireless mouse with adjustable DPI and long battery life."
    },
    {
      id: 3,
      name: "24-inch Monitor",
      price: 45000,
      stock: 7,
      category: "Electronics",
      rating: 4.7,
      image: "https://via.placeholder.com/150?text=Monitor",
      description: "Full HD IPS monitor with vibrant colors and 75Hz refresh rate."
    },
    {
      id: 4,
      name: "Gaming Headset",
      price: 8000,
      stock: 20,
      category: "Electronics",
      rating: 4.3,
      image: "https://via.placeholder.com/150?text=Headset",
      description: "Surround sound gaming headset with noise-cancelling microphone."
    },
    {
      id: 5,
      name: "Office Chair",
      price: 55000,
      stock: 5,
      category: "Furniture",
      rating: 4.6,
      image: "https://via.placeholder.com/150?text=Office+Chair",
      description: "Comfortable ergonomic office chair with lumbar support and mesh back."
    },
    {
      id: 6,
      name: "Table Lamp",
      price: 3500,
      stock: 14,
      category: "Furniture",
      rating: 4.1,
      image: "https://via.placeholder.com/150?text=Table+Lamp",
      description: "Modern LED table lamp with adjustable brightness and warm lighting."
    },
    {
      id: 7,
      name: "Bluetooth Speaker",
      price: 6000,
      stock: 18,
      category: "Electronics",
      rating: 4.4,
      image: "https://via.placeholder.com/150?text=Speaker",
      description: "Portable Bluetooth speaker with deep bass and 10-hour battery life."
    },
    {
      id: 8,
      name: "Laptop Stand",
      price: 3200,
      stock: 25,
      category: "Accessories",
      rating: 4.3,
      image: "https://via.placeholder.com/150?text=Laptop+Stand",
      description: "Aluminum laptop stand with adjustable height and proper ventilation."
    },
    {
      id: 9,
      name: "USB-C Hub",
      price: 2800,
      stock: 40,
      category: "Accessories",
      rating: 4.2,
      image: "https://via.placeholder.com/150?text=USB-C+Hub",
      description: "Multi-port USB-C hub with HDMI, USB 3.0, and SD card reader support."
    },
    {
      id: 10,
      name: "Smart LED Bulb",
      price: 1500,
      stock: 60,
      category: "Electronics",
      rating: 4.5,
      image: "https://via.placeholder.com/150?text=Smart+Bulb",
      description: "Energy-efficient smart bulb with app control and multiple color modes."
    }
  ];

  return NextResponse.json(products);
};

