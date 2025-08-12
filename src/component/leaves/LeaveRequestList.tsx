import React from "react";
import { LeaveRequest } from "@/contexts/LeaveContext";
import LeaveRequestCard from "./LeaveRequestCard";

interface LeaveRequestListProps {
    leaveRequests: LeaveRequest[];
    emptyMessage?: string;
}

const LeaveRequestList: React.FC<LeaveRequestListProps> = ({
    leaveRequests,
    emptyMessage = "No leave requests found"
}) => {
    if (!leaveRequests.length) {
        return (
            <div className="text-center py-8">
                <p className="text-muted-foreground">{emptyMessage}</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {leaveRequests.map((leaveRequest) => (
                <LeaveRequestCard key={leaveRequest.id} leaveRequest={leaveRequest} />
            ))}
        </div>
    );
};

export default LeaveRequestList;
