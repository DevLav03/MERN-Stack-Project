import { Outlet } from "react-router-dom";

import './authLayout.css'

const AuthLayout = () => {
  return (
    <div className="auth-container">

      <div className="main-content">
       <Outlet />
       
      </div>
    </div>
  );
};

export default AuthLayout;
