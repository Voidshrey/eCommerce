import React, { useEffect, useState } from "react";
import { orderService } from "../../api/ordersService";
import {
  Box,
  Button,
  Container,
  Typography,
  CircularProgress,
  Alert,
  Paper,
  Stack,
  Chip,
  Divider,
} from "@mui/material";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";

export const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigation = useNavigate();

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      try {
        const response = await orderService.myOrders();
        if (response.status === 200) {
          setOrders(response.data);
        }
      } catch (error) {
        console.error("Error fetching orders:", error);
        setError("Failed to fetch orders.");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  return (
    <Box sx={{ backgroundColor: "#f4f6f8", minHeight: "100vh", py: 4 }}>
      <Container maxWidth="md">
        <Button
          sx={{
            mb: 2,
            color: "#232f3e",
            fontWeight: "bold",
            textTransform: "none",
          }}
          startIcon={<ArrowBackIcon />}
          onClick={() => navigation("/products")}
        >
          Continue Shopping
        </Button>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 3 }}>
          <ShoppingBagIcon sx={{ color: "#ff9900", fontSize: "2rem" }} />
          <Typography
            variant="h4"
            sx={{ fontWeight: "bold", color: "#232f3e" }}
          >
            My Orders
          </Typography>
        </Box>

        {loading && (
          <Box sx={{ justifyContent: "center", my: 6, display: "flex" }}>
            <CircularProgress fontColor="#ff9900" />
          </Box>
        )}

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        {!loading && !error && orders.length === 0 && (
          <Paper sx={{ p: 5, textAlign: "center" }}>
            <Typography variant="h6" color="textSecondary" gutterBottom>
              You haven't placed any orders yet.
            </Typography>
            <Button
              onClick={() => navigation("/products")}
              sx={{
                mt: 2,
                backgroundColor: "#ff9900",
                color: "#232f3e",
                fontWeight: "bold",
              }}
            >
              Browse Products
            </Button>
          </Paper>
        )}

        <Stack spacing={3}>
          {orders.map((order) => (
            <Paper
              key={order.orderId}
              elevation={2}
              sx={{
                borderRadius: 2,
                overflow: "hidden",
                borderTop: "4px solid #232f3e",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  p: 2.5,
                  backgroundColor: "#fafafa",
                  alignItems: "center",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  gap: 2,
                }}
              >
                <Box>
                  <Typography variant="subtitle2" color="textSecondary">
                    Order #{order.orderId}
                  </Typography>
                  {order.orderDate && (
                    <Typography variant="body2" color="text.secondary">
                      • Placed on{" "}
                      {new Date(order.orderDate).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}{" "}
                      at:{" "}
                      {new Date(order.orderDate).toLocaleTimeString("en-IN", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </Typography>
                  )}
                  <Typography variant="body2" color="textSecondary">
                    Ship to:{" "}
                    <strong>
                      {order.shippingAddress || "Standard Delivery"}
                    </strong>
                  </Typography>
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: "bold", color: "#2e7d32" }}
                  >
                    ₹{Number(order.totalAmount || 0).toFixed(2)}
                  </Typography>
                  <Chip
                    label={order.status || "PLACED"}
                    color="success"
                    size="small"
                    sx={{ fontWeight: "bold" }}
                  />
                </Box>
                <Divider />
                <Box sx={{ p: 2.5 }}>
                  {(order.items || []).map((item, index) => (
                    <Box
                      key={index}
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        py: 1,
                        borderBottom:
                          index !== (order.items || order.orderItems).length - 1
                            ? "1px solid #eee"
                            : "none",
                      }}
                    >
                      <Typography variant="body1" sx={{ fontWeight: "medium" }}>
                        {item.productName} x {item.quantity}
                      </Typography>
                      <Typography variant="body1" color="text.secondary">
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Paper>
          ))}
        </Stack>
      </Container>
    </Box>
  );
};
