
import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { toast } from "@/component/ui/use-toast";
import { useAuth } from "./AuthContext";

export type LeaveStatus = "pending" | "approved" | "rejected";

export interface LeaveRequest {
    id: string;
    userId: string;
    startDate: Date;
    endDate: Date;
    reason: string;
    status: LeaveStatus;
    createdAt: Date;
    updatedAt?: Date;
    reviewedBy?: string;
    reviewComments?: string;
}

interface LeaveContextType {
    leaveRequests: LeaveRequest[];
    applyForLeave: (request: Omit<LeaveRequest, "id" | "createdAt" | "status" | "userId">) => void;
    updateLeaveStatus: (id: string, status: LeaveStatus, reviewComments?: string) => void;
    getUserLeaveRequests: () => LeaveRequest[];
    getPendingLeaveRequests: () => LeaveRequest[];
}

const LeaveContext = createContext<LeaveContextType | undefined>(undefined);

// Mock leave requests for demonstration
const INITIAL_LEAVE_REQUESTS: LeaveRequest[] = [
    {
        id: "1",
        userId: "2",
        startDate: new Date(2025, 3, 20), // April 20, 2025
        endDate: new Date(2025, 3, 25), // April 25, 2025
        reason: "Family vacation",
        status: "pending",
        createdAt: new Date(2025, 3, 1), // April 1, 2025
    },
];

export const LeaveProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>([]);
    const { user } = useAuth();

    useEffect(() => {
        // Load leave requests from localStorage or initialize with mock data
        const storedRequests = localStorage.getItem("taskmanager_leave_requests");
        if (storedRequests) {
            const parsedRequests = JSON.parse(storedRequests);
            // Convert string dates back to Date objects
            const formattedRequests = parsedRequests.map((request: any) => ({
                ...request,
                startDate: new Date(request.startDate),
                endDate: new Date(request.endDate),
                createdAt: new Date(request.createdAt),
                updatedAt: request.updatedAt ? new Date(request.updatedAt) : undefined,
            }));
            setLeaveRequests(formattedRequests);
        } else {
            setLeaveRequests(INITIAL_LEAVE_REQUESTS);
        }
    }, []);

    // Save leave requests to localStorage whenever they change
    useEffect(() => {
        if (leaveRequests.length > 0) {
            localStorage.setItem("taskmanager_leave_requests", JSON.stringify(leaveRequests));
        }
    }, [leaveRequests]);

    const applyForLeave = (request: Omit<LeaveRequest, "id" | "createdAt" | "status" | "userId">) => {
        if (!user) return;

        const newRequest: LeaveRequest = {
            ...request,
            id: Date.now().toString(),
            userId: user.id,
            createdAt: new Date(),
            status: "pending",
        };

        setLeaveRequests([...leaveRequests, newRequest]);
        toast({
            title: "Leave Request Submitted",
            description: "Your leave request has been submitted for approval.",
        });
    };

    const updateLeaveStatus = (id: string, status: LeaveStatus, reviewComments?: string) => {
        if (!user) return;

        setLeaveRequests(
            leaveRequests.map((request) => {
                if (request.id === id) {
                    return {
                        ...request,
                        status,
                        updatedAt: new Date(),
                        reviewedBy: user.id,
                        reviewComments: reviewComments || request.reviewComments,
                    };
                }
                return request;
            })
        );

        toast({
            title: "Leave Request Updated",
            description: `Leave request has been ${status}.`,
        });
    };

    const getUserLeaveRequests = () => {
        if (!user) return [];
        return leaveRequests.filter((request) => request.userId === user.id);
    };

    const getPendingLeaveRequests = () => {
        return leaveRequests.filter((request) => request.status === "pending");
    };

    return (
        <LeaveContext.Provider
            value={{
                leaveRequests,
                applyForLeave,
                updateLeaveStatus,
                getUserLeaveRequests,
                getPendingLeaveRequests,
            }}
        >
            {children}
        </LeaveContext.Provider>
    );
};

export const useLeave = () => {
    const context = useContext(LeaveContext);
    if (context === undefined) {
        throw new Error("useLeave must be used within a LeaveProvider");
    }
    return context;
};
