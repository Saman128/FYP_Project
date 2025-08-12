import React from "react";
import { useTask } from "@/contexts/TaskContext";
import { useAuth } from "@/contexts/AuthContext";
import TaskList from "@/component/tasks/TaskList";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/component/ui/tabs";

const MyTasksPage: React.FC = () => {
    const { user } = useAuth();
    const { tasks } = useTask();

    if (!user) return null;

    // Get user's tasks
    const userTasks = tasks.filter(task => task.assignedTo === user.id);

    // Group tasks by status
    const pendingTasks = userTasks.filter(task => task.status === "pending");
    const inProgressTasks = userTasks.filter(task => task.status === "inProgress");
    const completedTasks = userTasks.filter(task => task.status === "completed");
    const approvedTasks = userTasks.filter(task => task.status === "approved");
    const rejectedTasks = userTasks.filter(task => task.status === "rejected");

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">My Tasks</h1>

            <Tabs defaultValue="pending" className="w-full">
                <TabsList className="grid grid-cols-5 mb-4">
                    <TabsTrigger value="pending">Pending</TabsTrigger>
                    <TabsTrigger value="inProgress">In Progress</TabsTrigger>
                    <TabsTrigger value="completed">Completed</TabsTrigger>
                    <TabsTrigger value="approved">Approved</TabsTrigger>
                    <TabsTrigger value="rejected">Rejected</TabsTrigger>
                </TabsList>
                <TabsContent value="pending">
                    <TaskList tasks={pendingTasks} emptyMessage="No pending tasks" />
                </TabsContent>
                <TabsContent value="inProgress">
                    <TaskList tasks={inProgressTasks} emptyMessage="No tasks in progress" />
                </TabsContent>
                <TabsContent value="completed">
                    <TaskList tasks={completedTasks} emptyMessage="No completed tasks" />
                </TabsContent>
                <TabsContent value="approved">
                    <TaskList tasks={approvedTasks} emptyMessage="No approved tasks" />
                </TabsContent>
                <TabsContent value="rejected">
                    <TaskList tasks={rejectedTasks} emptyMessage="No rejected tasks" />
                </TabsContent>
            </Tabs>
        </div>
    );
};

export default MyTasksPage;
