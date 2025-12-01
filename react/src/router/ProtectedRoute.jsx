import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export const ProtectedRoute = ({ children, permission }) => {
  const { auth } = useAuth();

  if (!auth.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (permission && !auth.permissions.includes(permission)) {
    return <Navigate to="/inicio" replace />;
  }

  return children;
};