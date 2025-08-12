import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { toast } from "@/component/ui/use-toast";

export type UserRole = "admin" | "user";

export interface User {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    avatar?: string;
}

interface AuthContextType {
    user: User | null;
    isLoading: boolean;
    login: (email: string, password: string) => Promise<void>;
    logout: () => void;
    isAdmin: () => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for demonstration
const MOCK_USERS = [
    {
        id: "1",
        name: "Admin User",
        email: "admin@example.com",
        password: "admin123",
        role: "admin" as UserRole,
        avatar: "",
    },
    {
        id: "2",
        name: "Regular User",
        email: "user@example.com",
        password: "user123",
        role: "user" as UserRole,
        avatar: "",
    },
];

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    useEffect(() => {
        // Check for existing session
        const storedUser = localStorage.getItem("taskmanager_user");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setIsLoading(false);
    }, []);

    const login = async (email: string, password: string) => {
        setIsLoading(true);
        try {
            // Simulate API call delay
            await new Promise((resolve) => setTimeout(resolve, 1000));

            const foundUser = MOCK_USERS.find(
                (u) => u.email === email && u.password === password
            );

            if (foundUser) {
                const { password: _, ...userWithoutPassword } = foundUser;
                setUser(userWithoutPassword);
                localStorage.setItem("taskmanager_user", JSON.stringify(userWithoutPassword));
                toast({
                    title: "Login Successful",
                    description: `Welcome back, ${foundUser.name}!`,
                });
                return;
            }

            throw new Error("Invalid credentials");
        } catch (error) {
            toast({
                title: "Login Failed",
                description: error instanceof Error ? error.message : "Invalid credentials",
                variant: "destructive",
            });
            throw error;
        } finally {
            setIsLoading(false);
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("taskmanager_user");
        toast({
            title: "Logged Out",
            description: "You have been successfully logged out.",
        });
    };

    const isAdmin = () => {
        return user?.role === "admin";
    };

    return (
        <AuthContext.Provider value={{ user, isLoading, login, logout, isAdmin }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};
