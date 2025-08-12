import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/component/ui/card";
import { useTask } from "@/contexts/TaskContext";
import { useLeave } from "@/contexts/LeaveContext";
import { useAuth } from "@/contexts/AuthContext";
import { CheckCircle2, Clock, CalendarDays, AlertTriangle } from "lucide-react";
import TaskList from "../tasks/TaskList";
import LeaveRequestList from "../leaves/LeaveRequestList";

const UserDashboard: React.FC = () => {
    const { user } = useAuth();
    const { tasks } = useTask();
    const { leaveRequests } = useLeave();

    if (!user) return null;

    // Get user's tasks
    const userTasks = tasks.filter(task => task.assignedTo === user.id);

    // Get pending tasks
    const pendingTasks = userTasks.filter(task =>
        task.status === "pending" || task.status === "inProgress"
    );

    // Get completed/rejected tasks
    const completedTasks = userTasks.filter(task =>
        task.status === "completed" || task.status === "approved"
    );

    // Get overdue tasks
    const overdueTasks = pendingTasks.filter(task => new Date() > task.dueDate);

    // Get user's leave requests
    const userLeaveRequests = leaveRequests.filter(request => request.userId === user.id);

    // Get pending leave requests
    const pendingLeaveRequests = userLeaveRequests.filter(request => request.status === "pending");

    // Stats for the dashboard
    const stats = [
        {
            title: "Pending Tasks",
            value: pendingTasks.length,
            icon: <Clock className="h-4 w-4 text-yellow-600" />,
        },
        {
            title: "Completed Tasks",
            value: completedTasks.length,
            icon: <CheckCircle2 className="h-4 w-4 text-green-600" />,
        },
        {
            title: "Overdue Tasks",
            value: overdueTasks.length,
            icon: <AlertTriangle className="h-4 w-4 text-red-600" />,
        },
        {
            title: "Leave Requests",
            value: pendingLeaveRequests.length,
            icon: <CalendarDays className="h-4 w-4 text-blue-600" />,
        },
    ];

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">My Dashboard</h1>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, index) => (
                    <Card key={index}>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                            {stat.icon}
                        </CardHeader>
                        <CardContent>
                            <p className="text-2xl font-bold">{stat.value}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Tasks Section */}
            <div className="space-y-4">
                <h2 className="text-xl font-semibold">My Tasks</h2>
                <TaskList
                    tasks={pendingTasks.slice(0, 3)}
                    emptyMessage="No pending tasks"
                />
            </div>

            {/* Leave Requests Section */}
            <div className="space-y-4">
                <h2 className="text-xl font-semibold">My Leave Requests</h2>
                <LeaveRequestList
                    leaveRequests={userLeaveRequests.slice(0, 3)}
                    emptyMessage="No leave requests"
                />
            </div>
        </div>
    );
};

export default UserDashboard;
