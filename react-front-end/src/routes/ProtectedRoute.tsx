import { Navigate, Outlet } from "react-router-dom";
import { isLoggedIn } from "../service/tokenService";

const ProtectedRoute = () => {

  if (!isLoggedIn()) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;


