This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

# Product Inventory Web App

A modern web application for managing products and orders with real-time updates, filtering, and detailed product views. Built with **Next.js**, **Redux Toolkit**, and **Material-UI**.

## Features

- List all products with sorting, filtering, and pagination.
- View detailed product information with image preview.
- Update product stock and status.
- Debounced search and filters for optimal performance.
- Responsive design for desktop and mobile.
- Notifications for user actions and API responses.

---

## Tech Stack

- **Framework:** Next.js 14  
- **State Management:** Redux Toolkit  
- **UI Library:** Material-UI (MUI)  
- **Language:** TypeScript  
- **API:** RESTful endpoints with `fetch`

---

---

## Architecture Overview

### State Management
- Global state managed via **Redux Toolkit**.
- Asynchronous API requests handled with `createAsyncThunk`.
- Component-level state managed with `useState` for local UI needs.

### Component Architecture
- **Pages:** Route containers.
- **Containers/Features:** Handle logic and data fetching.
- **UI Components:** Reusable presentational components (`DataGrid`, `FilterPanel`, `ProductCard`).
- **Hooks:** Custom hooks for repeated logic (e.g., `useDebounce`, `useProducts`).

### API Integration
- `fetch` used inside Redux thunks for REST API calls.
- Proper error handling with `rejectWithValue`.
- Debounced requests for search and filters.
- Minimal caching in Redux store to reduce redundant calls.

### UI/UX Decisions
- Material-UI for responsive, consistent components.
- Data tables with sorting, filtering, and pagination.
- Snackbar notifications for feedback.
- Mobile-first design and accessible controls.

---

## Getting Started

### Prerequisites
- Node.js >= 20.x  
- npm or yarn

### Installation
```bash
# Clone the repository
git clone https://github.com/username/product-inventory-app.git
cd product-inventory-app

# Folder structure 
/src
  /components       # Reusable UI components
  /containers       # Feature-specific logic containers
  /pages            # Next.js pages
  /redux            # Redux slices and store
  /hooks            # Custom hooks
  /types            # TypeScript type definitions
  /utils            # Helper functions

