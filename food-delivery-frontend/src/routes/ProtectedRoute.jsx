import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

export default function ProtectedRoute({ children }) {
  const token = useSelector((state) => state.auth.token);
  return token ? children : <Navigate to="/login" replace />;
}
const user = JSON.parse(localStorage.getItem("user")); // or from redux
if (!user) return <Navigate to="/login" />;
if (requiredRole && user.role !== requiredRole) return <Navigate to="/" />;