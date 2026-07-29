import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";

import { getProfile } from "../api/profile.api";

import Header from "../component/header";
import Sidebar from "../component/navbar";
import Footer from "../component/footer";

import './adminLayout.css';

type User = {
  role: any;
};

const AdminLayout = () => {

  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    getProfile().then((data) => {
      setUser({ role: data.role });
    });
  }, []);

  if (!user) return null; // or loader

  return (
    <div className="admin-container">
      <Sidebar role={user.role} />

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

