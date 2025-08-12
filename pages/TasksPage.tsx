import React from "react";
import { useTask } from "@/contexts/TaskContext";
import TaskList from "@/component/tasks/TaskList";
import TaskForm from "@/component/tasks/TaskForm";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/component/ui/tabs";

const TasksPage: React.FC = () => {
    const { tasks } = useTask();

    // Group tasks by status
    const pendingTasks = tasks.filter(task => task.status === "pending");
    const inProgressTasks = tasks.filter(task => task.status === "inProgress");
    const completedTasks = tasks.filter(task => task.status === "completed");
    const approvedTasks = tasks.filter(task => task.status === "approved");
    const rejectedTasks = tasks.filter(task => task.status === "rejected");

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                <h1 className="text-2xl font-bold">Manage Tasks</h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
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

                <div>
                    <TaskForm />
                </div>
            </div>
        </div>
    );
};

export default TasksPage;
