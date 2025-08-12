import React from "react";
import { useLeave } from "@/contexts/LeaveContext";
import { useAuth } from "@/contexts/AuthContext";
import LeaveRequestList from "@/component/leaves/LeaveRequestList";
import LeaveRequestForm from "@/component/leaves/LeaveRequestForm";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/component/ui/tabs";

const MyLeavePage: React.FC = () => {
    const { user } = useAuth();
    const { leaveRequests } = useLeave();

    if (!user) return null;

    // Get user's leave requests
    const userLeaveRequests = leaveRequests.filter(request => request.userId === user.id);

    // Group leave requests by status
    const pendingRequests = userLeaveRequests.filter(request => request.status === "pending");
    const approvedRequests = userLeaveRequests.filter(request => request.status === "approved");
    const rejectedRequests = userLeaveRequests.filter(request => request.status === "rejected");

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                <h1 className="text-2xl font-bold">My Leave Applications</h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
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

                <div>
                    <LeaveRequestForm />
                </div>
            </div>
        </div>
    );
};

export default MyLeavePage;
