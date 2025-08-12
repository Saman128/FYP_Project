
import React from "react";
import { Task } from "@/contexts/TaskContext";
import TaskCard from "./TaskCard";

interface TaskListProps {
    tasks: Task[];
    emptyMessage?: string;
}

const TaskList: React.FC<TaskListProps> = ({
    tasks,
    emptyMessage = "No tasks found"
}) => {
    if (!tasks.length) {
        return (
            <div className="text-center py-8">
                <p className="text-muted-foreground">{emptyMessage}</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {tasks.map((task) => (
                <TaskCard key={task.id} task={task} />
            ))}
        </div>
    );
};

export default TaskList;
