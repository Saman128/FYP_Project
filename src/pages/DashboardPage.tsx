import React from "react";
import { useAuth } from "@/contexts/AuthContext";
import AdminDashboard from "@/component/dashboard/AdminDashboard";
import UserDashboard from "@/component/dashboard/UserDashboard";

const DashboardPage: React.FC = () => {
    const { isAdmin } = useAuth();

    return isAdmin() ? <AdminDashboard /> : <UserDashboard />;
};

export default DashboardPage;
