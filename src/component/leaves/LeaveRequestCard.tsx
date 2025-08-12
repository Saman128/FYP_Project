import React from "react";
import { format } from "date-fns";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/component/ui/card";
import { Button } from "@/component/ui/button";
import { Badge } from "@/component/ui/badge";
import { LeaveRequest, LeaveStatus, useLeave } from "@/contexts/LeaveContext";
import { useAuth } from "@/contexts/AuthContext";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/component/ui/alert-dialog";
import { Textarea } from "@/component/ui/textarea";
import { Label } from "@/component/ui/label";
import { CalendarDays, Clock } from "lucide-react";

interface LeaveRequestCardProps {
    leaveRequest: LeaveRequest;
}

const LeaveRequestCard: React.FC<LeaveRequestCardProps> = ({ leaveRequest }) => {
    const { updateLeaveStatus } = useLeave();
    const { user, isAdmin } = useAuth();
    const [reviewComments, setReviewComments] = React.useState("");

    // Status color and label mapping
    const statusConfig: Record<LeaveStatus, { color: string; label: string }> = {
        pending: { color: "bg-yellow-100 text-yellow-800", label: "Pending" },
        approved: { color: "bg-green-100 text-green-800", label: "Approved" },
        rejected: { color: "bg-red-100 text-red-800", label: "Rejected" }
    };

    // Calculate the number of days
    const daysDifference = Math.ceil(
        (leaveRequest.endDate.getTime() - leaveRequest.startDate.getTime()) / (1000 * 60 * 60 * 24) + 1
    );

    // Actions available based on status and user role
    const getAvailableActions = () => {
        if (isAdmin() && leaveRequest.status === "pending") {
            return [
                { label: "Approve", action: () => updateLeaveStatus(leaveRequest.id, "approved", reviewComments), variant: "default" as const },
                { label: "Reject", action: () => updateLeaveStatus(leaveRequest.id, "rejected", reviewComments), variant: "destructive" as const },
            ];
        }
        return [];
    };

    const actions = getAvailableActions();

    return (
        <Card>
            <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                    <CardTitle className="text-lg font-medium">
                        Leave Request
                    </CardTitle>
                    <Badge className={statusConfig[leaveRequest.status].color}>
                        {statusConfig[leaveRequest.status].label}
                    </Badge>
                </div>
            </CardHeader>
            <CardContent>
                <div className="space-y-3">
                    <p className="text-sm text-gray-600 mb-2">{leaveRequest.reason}</p>

                    <div className="flex flex-col space-y-1 text-sm">
                        <div className="flex items-center text-muted-foreground">
                            <CalendarDays className="h-4 w-4 mr-2" />
                            <span>From {format(leaveRequest.startDate, "MMM d, yyyy")} to {format(leaveRequest.endDate, "MMM d, yyyy")}</span>
                        </div>
                        <div className="flex items-center text-muted-foreground">
                            <Clock className="h-4 w-4 mr-2" />
                            <span>Duration: {daysDifference} day{daysDifference > 1 ? 's' : ''}</span>
                        </div>
                    </div>

                    {leaveRequest.reviewComments && (
                        <div className="mt-3 p-2 bg-muted rounded-md">
                            <p className="text-xs font-medium">Review Comments:</p>
                            <p className="text-sm">{leaveRequest.reviewComments}</p>
                        </div>
                    )}
                </div>
            </CardContent>

            {actions.length > 0 && (
                <CardFooter className="pt-0 flex-col">
                    <div className="w-full mb-3">
                        <Label htmlFor="reviewComments" className="text-xs mb-1">
                            Review Comments (optional)
                        </Label>
                        <Textarea
                            id="reviewComments"
                            placeholder="Add comments for your decision..."
                            value={reviewComments}
                            onChange={(e) => setReviewComments(e.target.value)}
                            rows={2}
                            className="text-sm"
                        />
                    </div>

                    <div className="flex justify-end space-x-2 w-full">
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
                                                This will reject the leave request and notify the employee.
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
                    </div>
                </CardFooter>
            )}
        </Card>
    );
};

export default LeaveRequestCard;
