import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import Loader from "../../components/ui/Loader";

const PublicRoutes = () => {
  const { authUser, loading } = useAuth();
  console.log("authUser", authUser);
  if (loading) {
    return <Loader />;
  }
  if (authUser) {
    return <Navigate to="/dashboard" />;
  }
  return <Outlet />;
};
export default PublicRoutes;
