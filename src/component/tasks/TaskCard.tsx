import React from "react";
import { format } from "date-fns";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/component/ui/card";
import { Button } from "@/component/ui/button";
import { Badge } from "@/component/ui/badge";
import { Task, TaskStatus, useTask } from "@/contexts/TaskContext";
import { useAuth } from "@/contexts/AuthContext";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/component/ui/alert-dialog";
import { Calendar, Clock, Flag } from "lucide-react";

interface TaskCardProps {
    task: Task;
}

const TaskCard: React.FC<TaskCardProps> = ({ task }) => {
    const { updateTaskStatus, deleteTask } = useTask();
    const { user, isAdmin } = useAuth();

    // Calculate if task is overdue
    const isOverdue = new Date() > task.dueDate && task.status !== "completed" && task.status !== "approved";

    // Priority color mapping
    const priorityColors = {
        low: "bg-blue-100 text-blue-800",
        medium: "bg-yellow-100 text-yellow-800",
        high: "bg-red-100 text-red-800"
    };

    // Status color and label mapping
    const statusConfig: Record<TaskStatus, { color: string; label: string }> = {
        pending: { color: "bg-gray-100 text-gray-800", label: "Pending" },
        inProgress: { color: "bg-blue-100 text-blue-800", label: "In Progress" },
        completed: { color: "bg-green-100 text-green-800", label: "Completed" },
        approved: { color: "bg-emerald-100 text-emerald-800", label: "Approved" },
        rejected: { color: "bg-red-100 text-red-800", label: "Rejected" }
    };

    // Actions available based on task status and user role
    const getAvailableActions = () => {
        if (isAdmin()) {
            switch (task.status) {
                case "pending":
                    return [
                        { label: "Delete", action: () => deleteTask(task.id), variant: "destructive" as const },
                    ];
                case "completed":
                    return [
                        { label: "Approve", action: () => updateTaskStatus(task.id, "approved"), variant: "default" as const },
                        { label: "Reject", action: () => updateTaskStatus(task.id, "rejected"), variant: "destructive" as const },
                    ];
                default:
                    return [];
            }
        } else {
            // Regular user actions
            if (task.assignedTo === user?.id) {
                switch (task.status) {
                    case "pending":
                        return [
                            { label: "Start Task", action: () => updateTaskStatus(task.id, "inProgress"), variant: "default" as const },
                        ];
                    case "inProgress":
                        return [
                            { label: "Mark Complete", action: () => updateTaskStatus(task.id, "completed"), variant: "default" as const },
                        ];
                    default:
                        return [];
                }
            }
        }
        return [];
    };

    const actions = getAvailableActions();

    return (
        <Card className={`overflow-hidden ${isOverdue ? 'border-red-300' : ''}`}>
            <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                    <CardTitle className="text-lg font-medium">{task.title}</CardTitle>
                    <Badge className={priorityColors[task.priority]}>
                        <Flag className="h-3 w-3 mr-1" />
                        {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                    </Badge>
                </div>
                <Badge variant="outline" className={statusConfig[task.status].color}>
                    {statusConfig[task.status].label}
                </Badge>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-gray-600 mb-4">{task.description}</p>
                <div className="flex flex-col space-y-1 text-sm">
                    <div className="flex items-center text-muted-foreground">
                        <Calendar className="h-4 w-4 mr-2" />
                        <span>Due: {format(task.dueDate, "MMM d, yyyy")}</span>
                    </div>
                    <div className="flex items-center text-muted-foreground">
                        <Clock className="h-4 w-4 mr-2" />
                        <span>Created: {format(task.createdAt, "MMM d, yyyy")}</span>
                    </div>
                </div>
            </CardContent>

            {actions.length > 0 && (
                <CardFooter className="flex justify-end space-x-2 pt-0">
                    {actions.map((action, index) => (
                        action.variant === "destructive" ? (
                            <AlertDialog key={index}>
                                <AlertDialogTrigger asChild>
                                    <Button variant="destructive" size="sm">
                                        {action.label}
                                    </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                    <AlertDialogHeader>
                                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                        <AlertDialogDescription>
                                            This action cannot be undone.
                                        </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                                        <AlertDialogAction onClick={action.action}>
                                            Continue
                                        </AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>
                        ) : (
                            <Button
                                key={index}
                                onClick={action.action}
                                variant={action.variant}
                                size="sm"
                            >
                                {action.label}
                            </Button>
                        )
                    ))}
                </CardFooter>
            )}
        </Card>
    );
};

export default TaskCard;
