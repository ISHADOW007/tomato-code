import { useAppData } from "../context/AppContext";
import { Navigate, Outlet } from "react-router-dom";

const PublicRoute = () => {
  const { isAuth, user, loading } = useAppData();

  if (loading) return null;

  if (!isAuth) return <Outlet />;

  if (user?.role === "seller") return <Navigate to="/seller" replace />;
  if (user?.role === "rider") return <Navigate to="/rider" replace />;
  if (user?.role === "admin") return <Navigate to="/admin" replace />;

  return <Navigate to="/" replace />;
};

export default PublicRoute;