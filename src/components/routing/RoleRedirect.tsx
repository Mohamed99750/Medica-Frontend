import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

const RoleRedirect: React.FC = () => {
  const { authUser, loading } = useAuth();

  if (loading === "getMe") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!authUser) {
    return <Navigate to="/login" replace />;
  }

  if (authUser.role === "Provider") {
    return <Navigate to="/dashboard" replace />;
  } else if (authUser.role === "Patient") {
    return <Navigate to="/home" replace />;
  }

  return <Navigate to="/login" replace />;
};

export default RoleRedirect;
