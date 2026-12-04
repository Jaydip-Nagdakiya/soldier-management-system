import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Loader from "../loader/Loader";

function PrivateRoute() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <Loader />;
  }
  if (!isAuthenticated) {
    return (
      <Navigate to="/" replace state={{ message: "Please login first." }} />
    );
  }

  return <Outlet />;
}

export default PrivateRoute;