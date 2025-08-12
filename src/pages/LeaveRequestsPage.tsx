import React from "react";
import { useLeave } from "@/contexts/LeaveContext";
import LeaveRequestList from "@/component/leaves/LeaveRequestList";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/component/ui/tabs";

const LeaveRequestsPage: React.FC = () => {
    const { leaveRequests } = useLeave();

    // Group leave requests by status
    const pendingRequests = leaveRequests.filter(request => request.status === "pending");
    const approvedRequests = leaveRequests.filter(request => request.status === "approved");
    const rejectedRequests = leaveRequests.filter(request => request.status === "rejected");

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Leave Requests</h1>

            <Tabs defaultValue="pending" className="w-full">
                <TabsList className="grid grid-cols-3 mb-4">
                    <TabsTrigger value="pending">Pending</TabsTrigger>
                    <TabsTrigger value="approved">Approved</TabsTrigger>
                    <TabsTrigger value="rejected">Rejected</TabsTrigger>
                </TabsList>
                <TabsContent value="pending">
                    <LeaveRequestList
                        leaveRequests={pendingRequests}
                        emptyMessage="No pending leave requests"
                    />
                </TabsContent>
                <TabsContent value="approved">
                    <LeaveRequestList
                        leaveRequests={approvedRequests}
                        emptyMessage="No approved leave requests"
                    />
                </TabsContent>
                <TabsContent value="rejected">
                    <LeaveRequestList
                        leaveRequests={rejectedRequests}
                        emptyMessage="No rejected leave requests"
                    />
                </TabsContent>
            </Tabs>
        </div>
    );
};

export default LeaveRequestsPage;
