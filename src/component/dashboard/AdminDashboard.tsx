import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/component/ui/card";
import { useTask } from "@/contexts/TaskContext";
import { useLeave } from "@/contexts/LeaveContext";
import { CheckCircle2, Clock, Users, CalendarDays } from "lucide-react";
import TaskList from "../tasks/TaskList";

const AdminDashboard: React.FC = () => {
    const { tasks } = useTask();
    const { leaveRequests } = useLeave();

    // Get pending tasks
    const pendingTasks = tasks.filter(task => task.status === "pending");

    // Get completed tasks awaiting approval
    const completedTasks = tasks.filter(task => task.status === "completed");

    // Get pending leave requests
    const pendingLeaveRequests = leaveRequests.filter(request => request.status === "pending");

    // Stats for the dashboard
    const stats = [
        {
            title: "Total Tasks",
            value: tasks.length,
            icon: <CheckCircle2 className="h-4 w-4 text-primary" />,
        },
        {
            title: "Tasks Awaiting Review",
            value: completedTasks.length,
            icon: <Clock className="h-4 w-4 text-yellow-600" />,
        },
        {
            title: "Pending Leave Requests",
            value: pendingLeaveRequests.length,
            icon: <CalendarDays className="h-4 w-4 text-blue-600" />,
        },
        {
            title: "Team Members",
            value: 1, // Hardcoded for demo
            icon: <Users className="h-4 w-4 text-green-600" />,
        },
    ];

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>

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

            {/* Tasks Awaiting Review */}
            <div className="space-y-4">
                <h2 className="text-xl font-semibold">Tasks Awaiting Review</h2>
                <TaskList
                    tasks={completedTasks}
                    emptyMessage="No tasks awaiting review"
                />
            </div>

            {/* Recently Created Tasks */}
            <div className="space-y-4">
                <h2 className="text-xl font-semibold">Recently Created Tasks</h2>
                <TaskList
                    tasks={pendingTasks.slice(0, 3)}
                    emptyMessage="No recent tasks"
                />
            </div>
        </div>
    );
};

export default AdminDashboard;
