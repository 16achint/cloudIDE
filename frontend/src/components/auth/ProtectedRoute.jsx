import { Navigate } from "react-router-dom";

// temporary mock auth
const isAuthenticated = false; // ❌ change this to true after login

export default function ProtectedRoute({ children }) {
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
}
