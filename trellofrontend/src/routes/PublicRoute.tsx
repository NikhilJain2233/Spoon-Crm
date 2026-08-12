import { Navigate, Outlet } from "react-router-dom";
import { isAuthenticated } from "../lib/auth";

const PublicRoute = () => {
  if (isAuthenticated()) return <Navigate to="/dashboard" replace />;
  return <Outlet />;
};

export default PublicRoute;
