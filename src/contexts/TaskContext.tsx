import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { toast } from "@/component/ui/use-toast";
import { useAuth } from "./AuthContext";

export type TaskStatus = "pending" | "inProgress" | "completed" | "rejected" | "approved";

export interface Task {
    id: string;
    title: string;
    description: string;
    assignedTo: string;
    assignedBy: string;
    dueDate: Date;
    createdAt: Date;
    status: TaskStatus;
    priority: "low" | "medium" | "high";
    comments?: string[];
}

interface TaskContextType {
    tasks: Task[];
    addTask: (task: Omit<Task, "id" | "createdAt" | "status">) => void;
    updateTaskStatus: (id: string, status: TaskStatus, comment?: string) => void;
    deleteTask: (id: string) => void;
    getTasksByUser: (userId: string) => Task[];
    getTasksForUser: () => Task[];
    getTasksAssignedByUser: () => Task[];
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

// Mock tasks for demonstration
const INITIAL_TASKS: Task[] = [
    {
        id: "1",
        title: "Complete Project Proposal",
        description: "Draft the initial proposal for the new client project with budget estimates.",
        assignedTo: "2",
        assignedBy: "1",
        dueDate: new Date(2025, 3, 15), // April 15, 2025
        createdAt: new Date(2025, 3, 1), // April 1, 2025
        status: "pending",
        priority: "high",
    },
    {
        id: "2",
        title: "Review Code Changes",
        description: "Review and approve the latest pull request for the frontend updates.",
        assignedTo: "2",
        assignedBy: "1",
        dueDate: new Date(2025, 3, 10), // April 10, 2025
        createdAt: new Date(2025, 3, 5), // April 5, 2025
        status: "inProgress",
        priority: "medium",
    },
    {
        id: "3",
        title: "Update Documentation",
        description: "Update the API documentation with the latest endpoints.",
        assignedTo: "2",
        assignedBy: "1",
        dueDate: new Date(2025, 3, 20), // April 20, 2025
        createdAt: new Date(2025, 3, 8), // April 8, 2025
        status: "completed",
        priority: "low",
    },
];

export const TaskProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [tasks, setTasks] = useState<Task[]>([]);
    const { user } = useAuth();

    useEffect(() => {
        // Load tasks from localStorage or initialize with mock data
        const storedTasks = localStorage.getItem("taskmanager_tasks");
        if (storedTasks) {
            const parsedTasks = JSON.parse(storedTasks);
            // Convert string dates back to Date objects
            const formattedTasks = parsedTasks.map((task: any) => ({
                ...task,
                dueDate: new Date(task.dueDate),
                createdAt: new Date(task.createdAt),
            }));
            setTasks(formattedTasks);
        } else {
            setTasks(INITIAL_TASKS);
        }
    }, []);

    // Save tasks to localStorage whenever they change
    useEffect(() => {
        if (tasks.length > 0) {
            localStorage.setItem("taskmanager_tasks", JSON.stringify(tasks));
        }
    }, [tasks]);

    const addTask = (task: Omit<Task, "id" | "createdAt" | "status">) => {
        if (!user) return;

        const newTask: Task = {
            ...task,
            id: Date.now().toString(),
            createdAt: new Date(),
            status: "pending",
        };

        setTasks([...tasks, newTask]);
        toast({
            title: "Task Created",
            description: "The task has been successfully created.",
        });
    };

    const updateTaskStatus = (id: string, status: TaskStatus, comment?: string) => {
        setTasks(
            tasks.map((task) => {
                if (task.id === id) {
                    const updatedTask = { ...task, status };
                    if (comment) {
                        updatedTask.comments = [...(task.comments || []), comment];
                    }
                    return updatedTask;
                }
                return task;
            })
        );

        toast({
            title: "Task Updated",
            description: `Task status changed to ${status}.`,
        });
    };

    const deleteTask = (id: string) => {
        setTasks(tasks.filter((task) => task.id !== id));
        toast({
            title: "Task Deleted",
            description: "The task has been permanently deleted.",
        });
    };

    const getTasksByUser = (userId: string) => {
        return tasks.filter((task) => task.assignedTo === userId);
    };

    const getTasksForUser = () => {
        if (!user) return [];
        return tasks.filter((task) => task.assignedTo === user.id);
    };

    const getTasksAssignedByUser = () => {
        if (!user) return [];
        return tasks.filter((task) => task.assignedBy === user.id);
    };

    return (
        <TaskContext.Provider
            value={{
                tasks,
                addTask,
                updateTaskStatus,
                deleteTask,
                getTasksByUser,
                getTasksForUser,
                getTasksAssignedByUser,
            }}
        >
            {children}
        </TaskContext.Provider>
    );
};

export const useTask = () => {
    const context = useContext(TaskContext);
    if (context === undefined) {
        throw new Error("useTask must be used within a TaskProvider");
    }
    return context;
};
