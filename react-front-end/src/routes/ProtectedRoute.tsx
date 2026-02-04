import { Navigate, Outlet } from "react-router-dom";
//import { useAuth } from "../context/authContext";

import { isLoggedIn } from "../service/tokenService";

const ProtectedRoute = () => {
  //const { isAuthenticated } = useAuth();

  console.log("ProtectedRoute - isLoggedIn:", isLoggedIn());

  if (!isLoggedIn()) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
