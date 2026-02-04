import { Routes, Route } from "react-router-dom";

import AuthLayout from "../layouts/authLayout.tsx";
import Login from "../pages/auth/login.tsx";

import AdminLayout from "../layouts/adminLayout.tsx";
import Dashboard from "../pages/admin/dashboard.tsx";
import Users from "../pages/admin/users.tsx";
import Settings from "../pages/admin/settings.tsx";
import Profile from "../pages/admin/profile.tsx";

import ProtectedRoute from "./ProtectedRoute.tsx";

const AppRoutes = () => {
    return (
        <Routes>
            
            // Auth Routes
            <Route path="/" element={<AuthLayout />}>
                <Route index element={<Login />} />
            </Route>


            // Admin Routes
            <Route element={<ProtectedRoute />}>
                <Route element={<AdminLayout />}>
                    <Route path="dashboard" element={<Dashboard />} />
                    <Route path="users" element={<Users />} />
                    <Route path="settings" element={<Settings />} />
                    <Route path="profile" element={<Profile />} />
                </Route>
            </Route>
        </Routes>
    );
};

export default AppRoutes;
