import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import Loader from "../../components/ui/Loader";

const PrivateRoute = () => {
  const { authUser, loading } = useAuth();

  if (loading) {
    return <Loader />;
  }

  if (!authUser) {
    return <Navigate to="/login" />;
  }

  return (
    <>
      <Outlet />
    </>
  );
};

export default PrivateRoute;
