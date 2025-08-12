import React, { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useTask } from "@/contexts/TaskContext";
import { Button } from "@/component/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/component/ui/card";
import { Input } from "@/component/ui/input";
import { Label } from "@/component/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/component/ui/select";
import { Textarea } from "@/component/ui/textarea";
import { Calendar } from "@/component/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/component/ui/popover";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";

// Mock user data for the user selection dropdown
const MOCK_USERS = [
    { id: "2", name: "Regular User" },
];

const TaskForm: React.FC = () => {
    const { user } = useAuth();
    const { addTask } = useTask();
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        assignedTo: "",
        priority: "medium" as "low" | "medium" | "high",
    });
    const [dueDate, setDueDate] = useState<Date | undefined>(
        new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // Default to 7 days from now
    );
    const [error, setError] = useState("");

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSelectChange = (name: string, value: string) => {
        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!user) return;
        if (!dueDate) {
            setError("Please select a due date");
            return;
        }
        if (!formData.assignedTo) {
            setError("Please select a user to assign this task");
            return;
        }

        addTask({
            title: formData.title,
            description: formData.description,
            assignedTo: formData.assignedTo,
            assignedBy: user.id,
            dueDate: dueDate,
            priority: formData.priority,
        });

        // Reset form
        setFormData({
            title: "",
            description: "",
            assignedTo: "",
            priority: "medium",
        });
        setDueDate(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000));
        setError("");
    };

    return (
        <Card className="w-full">
            <CardHeader>
                <CardTitle>Create New Task</CardTitle>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="title">Task Title</Label>
                        <Input
                            id="title"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="Enter task title"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Describe the task..."
                            rows={3}
                            required
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="assignedTo">Assign To</Label>
                            <Select
                                value={formData.assignedTo}
                                onValueChange={(value) => handleSelectChange("assignedTo", value)}
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Select a user" />
                                </SelectTrigger>
                                <SelectContent>
                                    {MOCK_USERS.map((user) => (
                                        <SelectItem key={user.id} value={user.id}>
                                            {user.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="priority">Priority</Label>
                            <Select
                                value={formData.priority}
                                onValueChange={(value) => handleSelectChange("priority", value as "low" | "medium" | "high")}
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Select priority" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="low">Low</SelectItem>
                                    <SelectItem value="medium">Medium</SelectItem>
                                    <SelectItem value="high">High</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="dueDate">Due Date</Label>
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button
                                    variant={"outline"}
                                    className={cn(
                                        "w-full justify-start text-left font-normal",
                                        !dueDate && "text-muted-foreground"
                                    )}
                                >
                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                    {dueDate ? format(dueDate, "PPP") : <span>Pick a date</span>}
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                                <Calendar
                                    mode="single"
                                    selected={dueDate}
                                    onSelect={setDueDate}
                                    initialFocus
                                    disabled={(date) => date < new Date()}
                                />
                            </PopoverContent>
                        </Popover>
                    </div>

                    {error && (
                        <div className="text-sm font-medium text-destructive">{error}</div>
                    )}

                    <CardFooter className="px-0 pb-0 pt-4">
                        <Button type="submit" className="w-full">
                            Create Task
                        </Button>
                    </CardFooter>
                </form>
            </CardContent>
        </Card>
    );
};

export default TaskForm;
