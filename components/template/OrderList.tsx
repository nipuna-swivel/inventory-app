"use client";
import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { fetchOrders } from "@/redux/orderSlice";
import { Order } from "@/types/Order";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Select,
  MenuItem,
  Chip,
  Typography,
  CircularProgress,
  Snackbar,
  Alert,
  TablePagination,
} from "@mui/material";

export default function OrderList() {
  const dispatch = useAppDispatch();
  const { items, loading, error, message } = useAppSelector(
    (state) => state.orders
  );

  const [filterStatus, setFilterStatus] = useState<string>("All");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarContent, setSnackbarContent] = useState({
    text: "",
    severity: "success" as "success" | "error",
  });

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  // Trigger Snackbar on error or success
  useEffect(() => {
    if (error) {
      setSnackbarContent({ text: error, severity: "error" });
      setOpenSnackbar(true);
    } else if (message) {
      setSnackbarContent({ text: message, severity: "success" });
      setOpenSnackbar(true);
    }
  }, [error, message]);

  const handleCloseSnackbar = () => {
    setOpenSnackbar(false);
  };

  const filteredOrders = items
    .filter((order) => filterStatus === "All" || order.status === filterStatus)
    .sort((a, b) =>
      sortOrder === "asc"
        ? new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        : new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

  // Pagination slice
  const paginatedOrders = filteredOrders.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const statusColors: Record<
    Order["status"],
    "default" | "success" | "warning" | "error"
  > = {
    Pending: "warning",
    Shipped: "default",
    Delivered: "success",
    Cancelled: "error",
  };

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0); // reset to first page
  };

  if (loading) return <CircularProgress />;

  return (
    <Paper sx={{ padding: 2 }}>
      <Select
        value={filterStatus}
        size="small"
        onChange={(e) => setFilterStatus(e.target.value)}
        sx={{ marginBottom: 2, width: 200 }}
      >
        <MenuItem value="All">All</MenuItem>
        <MenuItem value="Pending">Pending</MenuItem>
        <MenuItem value="Shipped">Shipped</MenuItem>
        <MenuItem value="Delivered">Delivered</MenuItem>
        <MenuItem value="Cancelled">Cancelled</MenuItem>
      </Select>

      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Customer</TableCell>
              <TableCell>Total</TableCell>
              <TableCell>Status</TableCell>
              <TableCell
                style={{ cursor: "pointer" }}
                onClick={() =>
                  setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"))
                }
              >
                Date
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedOrders.map((order) => (
              <TableRow key={order.id}>
                <TableCell>{order.id}</TableCell>
                <TableCell>{order.customer}</TableCell>
                <TableCell>${order.total.toFixed(2)}</TableCell>
                <TableCell>
                  <Chip
                    label={order.status}
                    color={statusColors[order.status]}
                  />
                </TableCell>
                <TableCell>
                  {new Date(order.createdAt).toLocaleDateString()}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination */}
      <TablePagination
        component="div"
        count={filteredOrders.length}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        rowsPerPageOptions={[5, 10, 25]}
      />

      {/* Snackbar for success/error */}
      <Snackbar
        open={openSnackbar}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbarContent.severity}
          sx={{ width: "100%" }}
        >
          {snackbarContent.text}
        </Alert>
      </Snackbar>
    </Paper>
  );
}
