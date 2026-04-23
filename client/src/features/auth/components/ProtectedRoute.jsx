import React from "react";
import { useAuth } from "../hooks/useAuth";
import AuthLoading from "./AuthLoading";
import { Navigate } from "react-router";

const ProtectedRoute = ({ children }) => {
  const navigate = useNavigate();
  const { user, loading } = useAuth();

  if (loading) {
    return <AuthLoading label="Checking authentication..." />;
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  return children;
};

export default ProtectedRoute;
