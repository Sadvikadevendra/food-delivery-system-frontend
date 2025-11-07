import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "../pages/HomePage";
import RegisterPage from "../features/auth/RegisterPage";
import LoginPage from "../features/auth/LoginPage";
import OrdersPage from "../pages/OrdersPage";
import  CartPage from "../features/auth/CartPage";
import AdminFoods from "../admin/AdminFoods";
import OrderTrackingPage from "../pages/OrderTrackingPage";


const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
     <Route path="/admin/foods" element={
  <ProtectedRoute>
    <AdminFoods />
  </ProtectedRoute>
} />

<Route path="/order/:id" element={
  <ProtectedRoute>
    <OrderTrackingPage />
  </ProtectedRoute>
} />

        {/* Private Routes - Coming soon with JWT */}
        <Route path="/cart" element={<ProtectedRoute><CartPage/></ProtectedRoute>} />
        <Route path="/orders" element={<ProtectedRoute><OrdersPage/></ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
