import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/component/ui/card";
import { Avatar, AvatarFallback } from "@/component/ui/avatar";
import { Badge } from "@/component/ui/badge";
import { useTask } from "@/contexts/TaskContext";
import { UserCircle } from "lucide-react";

// Mock user data
const MOCK_USERS = [
    {
        id: "2",
        name: "Regular User",
        email: "user@example.com",
        role: "user",
        status: "active",
    },
];

const UsersPage: React.FC = () => {
    const { getTasksByUser } = useTask();

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Manage Users</h1>

            <div className="grid grid-cols-1 gap-4">
                {MOCK_USERS.map((user) => {
                    const userTasks = getTasksByUser(user.id);
                    const pendingTasks = userTasks.filter(
                        (task) => task.status === "pending" || task.status === "inProgress"
                    );
                    const completedTasks = userTasks.filter(
                        (task) => task.status === "completed" || task.status === "approved"
                    );

                    return (
                        <Card key={user.id}>
                            <CardHeader className="pb-2">
                                <div className="flex justify-between items-center">
                                    <div className="flex items-center space-x-4">
                                        <Avatar>
                                            <AvatarFallback className="bg-primary/10 text-primary">
                                                {user.name.substring(0, 2).toUpperCase()}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <CardTitle className="text-lg">{user.name}</CardTitle>
                                            <p className="text-sm text-muted-foreground">{user.email}</p>
                                        </div>
                                    </div>
                                    <Badge variant="outline" className="bg-green-100 text-green-800">
                                        {user.status}
                                    </Badge>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-2 gap-4 mt-2">
                                    <div className="flex items-center space-x-2">
                                        <UserCircle className="h-5 w-5 text-muted-foreground" />
                                        <span className="text-sm text-muted-foreground">{user.role}</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <span className="text-sm font-medium">Tasks:</span>
                                        <Badge variant="secondary" className="ml-1">
                                            {pendingTasks.length} Pending
                                        </Badge>
                                        <Badge variant="secondary" className="ml-1">
                                            {completedTasks.length} Completed
                                        </Badge>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>
        </div>
    );
};

export default UsersPage;
