import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/component/ui/button";
import { ClipboardList } from "lucide-react";

const Index = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        // If user is already logged in, redirect to dashboard
        if (user) {
            navigate("/dashboard");
        }
    }, [user, navigate]);

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-accent/30">
            <div className="text-center max-w-3xl px-4">
                <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                    <ClipboardList className="h-10 w-10 text-primary-foreground" />
                </div>

                <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
                    Task Management System
                </h1>

                <p className="text-xl text-gray-600 mb-8">
                    A comprehensive platform for managing tasks, timelines, and leave requests
                    for teams of any size.
                </p>

                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <Button
                        size="lg"
                        className="px-8"
                        onClick={() => navigate("/login")}
                    >
                        Get Started
                    </Button>
                </div>

                <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="p-6 bg-white rounded-lg shadow-sm">
                        <h2 className="text-xl font-semibold mb-2">Task Assignment</h2>
                        <p className="text-gray-600">
                            Administrators can create and assign tasks with priorities and deadlines.
                        </p>
                    </div>

                    <div className="p-6 bg-white rounded-lg shadow-sm">
                        <h2 className="text-xl font-semibold mb-2">Task Management</h2>
                        <p className="text-gray-600">
                            Users can update task status, track progress, and receive feedback.
                        </p>
                    </div>

                    <div className="p-6 bg-white rounded-lg shadow-sm">
                        <h2 className="text-xl font-semibold mb-2">Leave Applications</h2>
                        <p className="text-gray-600">
                            Simple workflow for requesting time off and getting approvals.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Index;
