import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAppData } from "../context/AppContext";

interface Props {
  allowedRoles?: string[];
}

const ProtectedRoute = ({ allowedRoles }: Props) => {
  const { isAuth, user, loading } = useAppData();
  const location = useLocation();

  if (loading) return null;

  if (!isAuth) {
    return <Navigate to="/login" replace />;
  }

  // If role not selected
  if (!user?.role && location.pathname !== "/select-role") {
    return <Navigate to="/select-role" replace />;
  }

  // 🚀 AUTO REDIRECT BASED ON ROLE
  if (location.pathname === "/") {
    if (user?.role === "rider") {
      return <Navigate to="/rider" replace />;
    }
    if (user?.role === "seller") {
      return <Navigate to="/seller" replace />;
    }
    if (user?.role === "admin") {
      return <Navigate to="/admin" replace />;
    }
  }

  // Role restriction
  if (allowedRoles && user?.role && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;