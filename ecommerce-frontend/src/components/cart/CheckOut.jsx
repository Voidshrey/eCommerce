import { useState } from "react";
import {
  Container,
  Grid,
  Paper,
  Typography,
  Box,
  TextField,
  List,
  ListItem,
  ListItemText,
  Divider,
  Button,
  Alert,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartProvider";
import { orderService } from "../../api/ordersService";
import Snackbar from "@mui/material/Snackbar";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import LockIcon from "@mui/icons-material/Lock";

export default function CheckOut() {
  const navigate = useNavigate();
  const [shippingAddress, setShippingAddress] = useState({
    fullName: "",
    address: "",
    city: "",
    pincode: "",
    phone: "",
  });
  const [snackBar, setSnackBar] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  const { cartItems, grandTotal, setCartItems } = useCart();

  const handleCartCheckout = async (e) => {
    e.preventDefault();
    if (!shippingAddress) {
      setSnackBar({
        open: true,
        message: "Please enter a shipping address.",
        severity: "error",
      });
      return;
    }
    try {
      const address = `${shippingAddress.fullName}, ${shippingAddress.address}, ${shippingAddress.city}, ${shippingAddress.pincode}, ${shippingAddress.phone}`;
      const response = await orderService.orderCheckout(address);
      if (response.status === 200) {
        setSnackBar({
          open: true,
          message: "Order placed successfully!",
          severity: "success",
        });
        setCartItems([]);
        setTimeout(() => {
          // I need to take user to order summary page after order is placed successfully. For now, I am taking user to products page.
          navigate("/orders");
        }, 1500);
      }
    } catch (error) {
      console.error("Error placing order:", error);
      setSnackBar({
        open: true,
        message: "Failed to place order. Please try again.",
        severity: "error",
      });
    }
  };

  return (
    <Box sx={{ backgroundColor: "#f4f6f8", minHeight: "100vh", py: 4 }}>
      <Container maxWidth="lg">
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate("/products")}
          sx={{
            mb: 2,
            fontWeight: "bold",
            color: "#232f3e",
            textTransform: "none",
          }}
        >
          Back to Shopping
        </Button>
        <Typography
          variant="h4"
          gutterBottom
          sx={{ fontWeight: "bold", mb: 3, color: "#232f3e" }}
        >
          Checkout
        </Typography>
        <Grid container spacing={4}>
          <Grid item xs={12} md={7}>
            <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>
              <Box
                sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}
              >
                <Typography
                  variant="h6"
                  gutterBottom
                  sx={{ fontWeight: "bold", color: "#232f3e" }}
                >
                  <LocalShippingIcon sx={{ mr: 1 }} />
                  Shipping Information{" "}
                </Typography>
              </Box>
              <Box
                component="form"
                onSubmit={handleCartCheckout}
                sx={{ mt: 2 }}
              >
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <TextField
                      xs={12}
                      label="Full Name"
                      name="fullName"
                      value={shippingAddress.fullName}
                      onChange={(e) =>
                        setShippingAddress({
                          ...shippingAddress,
                          fullName: e.target.value,
                        })
                      }
                      fullWidth
                      required
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      xs={12}
                      label="Street Address / Flat No."
                      required
                      name="address"
                      value={shippingAddress.address}
                      onChange={(e) => {
                        setShippingAddress({
                          ...shippingAddress,
                          address: e.target.value,
                        });
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      required
                      fullWidth
                      label="City"
                      name="city"
                      value={shippingAddress.city}
                      onChange={(e) => {
                        setShippingAddress({
                          ...shippingAddress,
                          city: e.target.value,
                        });
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      required
                      fullWidth
                      label="Pincode"
                      name="pincode"
                      value={shippingAddress.pincode}
                      onChange={(e) => {
                        setShippingAddress({
                          ...shippingAddress,
                          pincode: e.target.value,
                        });
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      required
                      fullWidth
                      label="Phone"
                      name="phone"
                      value={shippingAddress.phone}
                      onChange={(e) => {
                        setShippingAddress({
                          ...shippingAddress,
                          phone: e.target.value,
                        });
                      }}
                    />
                  </Grid>
                </Grid>
                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  size="large"
                  disabled={cartItems.length === 0}
                  fullWidth
                  startIcon={<LockIcon />}
                  sx={{
                    mt: 4,
                    py: 1.5,
                    backgroundColor: "#ff9900",
                    color: "#232f3e",
                    fontSize: "1rem",
                    fontWeight: "bold",
                    "&:hover": {
                      backgroundColor: "#e68a00",
                    },
                  }}
                >
                  Place Order (₹{grandTotal.toFixed(2)})
                </Button>
              </Box>
            </Paper>
          </Grid>
          <Grid item xs={12} md={5}>
            <Paper
              elevation={3}
              sx={{
                p: 4,
                bgcolor: "#fafafa",
                border: "4px solid #232f3e",
                borderRadius: 2,
                position: { md: "sticky" },
                top: 24,
              }}
            >
              <Typography
                variant="h6"
                gutterBottom
                sx={{ fontWeight: "bold", color: "#232f3e", mb: 2 }}
              >
                Order Summary ({cartItems.length}{" "}
                {cartItems.length === 1 ? "item" : "items"})
              </Typography>
              <Divider />
              <List disablePadding sx={{ my: 1 }}>
                {cartItems.map((item) => (
                  <ListItem key={item.id} sx={{ px: 0, py: 1.5 }} divider>
                    <ListItemText
                      primary={
                        <Typography
                          variant="subtitle1"
                          sx={{ color: "#232f3e", fontWeight: "medium" }}
                        >
                          {item.productName}
                        </Typography>
                      }
                      secondary={`Qty: ${item.quantity} x ₹${item.price}`}
                    />
                    <Typography variant="subtitle2" sx={{ fontWeight: "bold" }}>
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </Typography>
                  </ListItem>
                ))}
              </List>
              <Divider sx={{ my: 2 }} />
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  mt: 2,
                  mb: 1,
                }}
              >
                <Typography color="textSecondary">Subtotal</Typography>
                <Typography>₹{grandTotal.toFixed(2)}</Typography>
              </Box>
              <Box
                sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}
              >
                <Typography color="textSecondary">Delivery Charges</Typography>
                <Typography sx={{ fontWeight: "bold", color: "#2e7d32" }}>
                  FREE
                </Typography>
              </Box>
              <Divider sx={{ my: 2 }} />

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Typography
                  variant="h6"
                  sx={{ fontWeight: "bold", color: "#232f3e" }}
                >
                  Total Payable
                </Typography>
                <Typography
                  variant="h5"
                  sx={{ fontWeight: "bold", color: "#2e7d32" }}
                >
                  ₹{grandTotal.toFixed(2)}
                </Typography>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>
      <Snackbar
        open={snackBar.open}
        autoHideDuration={3000}
        onClose={() => setSnackBar({ ...snackBar, open: false })}
      >
        <Alert severity={snackBar.severity} variant="filled">
          {snackBar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
