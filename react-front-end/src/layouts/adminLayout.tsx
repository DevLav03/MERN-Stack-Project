import { Outlet } from "react-router-dom";
import Header from "../component/header";
import Sidebar from "../component/navbar";
import Footer from "../component/footer";

import './adminLayout.css'

const AdminLayout = () => {
  return (
    <div className="admin-container">
      <Sidebar />

      <div className="main-content">
        <Header />
        <div className="page-content">
          <Outlet />
        </div>
        <Footer />
      </div>
    </div>
  );
};

export default AdminLayout;
