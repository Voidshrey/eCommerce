import LoginModal from "./components/auth/LoginModal";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import ProductList from "./components/products/ProductList";
import { CartProvider } from "./context/CartProvider";
import CheckOut from "./components/cart/CheckOut";
import { UserProvider } from "./context/UserProvider";
import { OrdersPage } from "./components/orders/OrdersPage";

export default function App() {
  return (
    <>
      <BrowserRouter>
        <UserProvider>
          <CartProvider>
            <Routes>
              <Route path="/login" element={<LoginModal />} />
              <Route
                path="/checkout"
                element={
                  <ProtectedRoute>
                    <CheckOut />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/orders"
                element={
                  <ProtectedRoute>
                    <OrdersPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/products"
                element={
                  <ProtectedRoute>
                    <ProductList />
                  </ProtectedRoute>
                }
              />
              <Route
                path="*"
                element={
                  <Navigate
                    to={localStorage.getItem("token") ? "/products" : "/login"}
                    replace
                  />
                }
              />
            </Routes>
          </CartProvider>
        </UserProvider>
      </BrowserRouter>
    </>
  );
}
