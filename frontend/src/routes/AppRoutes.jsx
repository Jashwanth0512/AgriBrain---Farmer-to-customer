import { Routes, Route, Navigate } from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import Farms from "../pages/Farms";
import Products from "../pages/Products";
import Marketplace from "../pages/Marketplace";
import Orders from "../pages/Orders";
import { useAuth } from "../context/AuthContext";

function PrivateRoute({ children, roles }) {
  const { user, loading } = useAuth();

  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/dashboard" replace />;

  return children;
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />
      <Route path="/marketplace" element={<Marketplace />} />

      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        }
      />

      <Route
        path="/farms"
        element={
          <PrivateRoute roles={["farmer", "admin"]}>
            <Farms />
          </PrivateRoute>
        }
      />

      <Route
        path="/products"
        element={
          <PrivateRoute roles={["farmer", "admin"]}>
            <Products />
          </PrivateRoute>
        }
      />

      <Route
        path="/orders"
        element={
          <PrivateRoute>
            <Orders />
          </PrivateRoute>
        }
      />
    </Routes>
  );
}
