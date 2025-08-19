import { createBrowserRouter, Navigate } from "react-router-dom";
import PublicRoutes from "../views/layouts/PublicRoutes";
import SignUp from "../views/auth/SignUp";
import Dashboard from "../views/dashboard/Dashboard";
import Login from "../views/auth/Login";
import Home from "../views/home/Home";
import Bookings from "../views/bookings/Bookings";
import ProtectedRoute from "../components/routing/ProtectedRoute";
import RoleRedirect from "../components/routing/RoleRedirect";

const router = createBrowserRouter([
  {
    path: "/",
    element: <PublicRoutes />,
    children: [
      {
        index: true,
        element: <RoleRedirect />,
      },
      {
        path: "/signup",
        element: <SignUp />,
      },
      {
        path: "/login",
        element: <Login />,
      },
    ],
  },
  {
    path: "/dashboard",
    element: (
      <ProtectedRoute allowedRoles={["Provider"]}>
        <Dashboard />
      </ProtectedRoute>
    ),
  },
  {
    path: "/home",
    element: (
      <ProtectedRoute allowedRoles={["Patient"]}>
        <Home />
      </ProtectedRoute>
    ),
  },
  {
    path: "/bookings",
    element: (
      <ProtectedRoute allowedRoles={["Patient"]}>
        <Bookings />
      </ProtectedRoute>
    ),
  },
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
]);

export default router;
