import React from "react";
import { cn } from "@/lib/utils";
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger } from "@/component/ui/sidebar";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/component/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/component/ui/avatar";
import { useNavigate, Link, Outlet, Navigate } from "react-router-dom";
import { Calendar, CheckCircle, ClipboardList, Code, Home, LayoutDashboard, LogOut, UserCircle, Users } from "lucide-react";

interface LayoutProps {
    children?: React.ReactNode;
    requireAuth?: boolean;
    requireAdmin?: boolean;
}

export const Layout: React.FC<LayoutProps> = ({
    children,
    requireAuth = true,
    requireAdmin = false
}) => {
    const { user, logout, isAdmin } = useAuth();
    const navigate = useNavigate();

    // If authentication is required and user is not logged in, redirect to login
    if (requireAuth && !user) {
        return <Navigate to="/login" replace />;
    }

    // If admin access is required and user is not an admin, redirect to dashboard
    if (requireAdmin && !isAdmin()) {
        return <Navigate to="/dashboard" replace />;
    }

    // If user is logged in and trying to access auth pages, redirect to dashboard
    if (user && !requireAuth) {
        return <Navigate to="/dashboard" replace />;
    }

    // Render auth pages without sidebar
    if (!requireAuth) {
        return <>{children || <Outlet />}</>;
    }

    // Admin menu items
    const adminMenuItems = [
        { title: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
        { title: "Manage Tasks", path: "/tasks", icon: ClipboardList },
        { title: "Manage Users", path: "/users", icon: Users },
        { title: "Leave Requests", path: "/leave-requests", icon: Calendar },
        { title: "Code Review", path: "/code-review", icon: Code },
    ];

    // User menu items
    const userMenuItems = [
        { title: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
        { title: "My Tasks", path: "/my-tasks", icon: CheckCircle },
        { title: "Leave Applications", path: "/leave", icon: Calendar },
        { title: "Code Workspace", path: "/code", icon: Code },
    ];

    // Use admin or user menu based on role
    const menuItems = isAdmin() ? adminMenuItems : userMenuItems;

    return (
        <SidebarProvider>
            <div className="min-h-screen flex w-full">
                <Sidebar>
                    <SidebarHeader className="p-4">
                        <Link to="/dashboard" className="flex items-center space-x-2">
                            <ClipboardList size={24} className="text-sidebar-primary" />
                            <span className="font-bold text-xl text-sidebar-primary">TaskHub</span>
                        </Link>
                    </SidebarHeader>
                    <SidebarContent>
                        <SidebarGroup>
                            <SidebarGroupLabel>Menu</SidebarGroupLabel>
                            <SidebarGroupContent>
                                <SidebarMenu>
                                    {menuItems.map((item) => (
                                        <SidebarMenuItem key={item.title}>
                                            <SidebarMenuButton asChild>
                                                <Link to={item.path} className="w-full">
                                                    <item.icon className="h-5 w-5 mr-3" />
                                                    <span>{item.title}</span>
                                                </Link>
                                            </SidebarMenuButton>
                                        </SidebarMenuItem>
                                    ))}
                                </SidebarMenu>
                            </SidebarGroupContent>
                        </SidebarGroup>
                        <SidebarGroup className="mt-auto">
                            <SidebarGroupContent>
                                <div className="px-3 py-2">
                                    <div className="flex items-center space-x-3 px-3 py-2">
                                        <Avatar>
                                            <AvatarImage src={user?.avatar} />
                                            <AvatarFallback className="bg-primary/10 text-primary">
                                                {user?.name.substring(0, 2).toUpperCase()}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div className="flex flex-col">
                                            <span className="font-medium">{user?.name}</span>
                                            <span className="text-xs text-muted-foreground">{user?.role}</span>
                                        </div>
                                    </div>
                                    <Button
                                        variant="ghost"
                                        className="w-full justify-start mt-2 text-sidebar-accent-foreground/80 hover:text-sidebar-accent-foreground hover:bg-sidebar-accent"
                                        onClick={() => {
                                            logout();
                                            navigate("/login");
                                        }}
                                    >
                                        <LogOut className="h-4 w-4 mr-2" />
                                        Logout
                                    </Button>
                                </div>
                            </SidebarGroupContent>
                        </SidebarGroup>
                    </SidebarContent>
                </Sidebar>

                <div className="flex-1 flex flex-col overflow-hidden">
                    <header className="border-b bg-white h-14 flex items-center px-6">
                        <SidebarTrigger />
                        <div className="ml-auto flex items-center">
                            <UserCircle className="h-5 w-5 text-muted-foreground" />
                            <span className="ml-2 text-sm text-muted-foreground">{user?.email}</span>
                        </div>
                    </header>

                    <main className="flex-1 overflow-auto p-6">
                        {children || <Outlet />}
                    </main>
                </div>
            </div>
        </SidebarProvider>
    );
};

export default Layout;
