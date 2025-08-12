import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useCode } from "@/contexts/CodeContext";
import CodeWorkspace from "../component/code/CodeWorkspace";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/component/ui/card";
import { Button } from "@/component/ui/button";

const CodeReviewPage: React.FC = () => {
    const navigate = useNavigate();
    const { isAdmin } = useAuth();
    const { getPendingSubmissions, reviewSubmission } = useCode();

    // Redirect non-admins
    if (!isAdmin()) return null;

    const pendingSubmissions = getPendingSubmissions();

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Code Review</h1>

            <div className="space-y-6">
                {pendingSubmissions.length === 0 ? (
                    <Card>
                        <CardHeader>
                            <CardTitle>No pending submissions</CardTitle>
                            <CardDescription>
                                There are no code submissions waiting for review.
                            </CardDescription>
                        </CardHeader>
                    </Card>
                ) : (
                    pendingSubmissions.map((submission) => (
                        <Card key={submission.id} className="mb-4">
                            <CardHeader>
                                <CardTitle className="flex justify-between items-center">
                                    <span>{submission.title}</span>
                                    <span className="text-sm text-muted-foreground">
                                        Submitted by: {submission.userName}
                                    </span>
                                </CardTitle>
                                <CardDescription>
                                    {submission.description || "No description provided"}
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <CodeWorkspace
                                    submission={submission}
                                    readOnly={true}
                                    onReview={reviewSubmission}
                                />
                            </CardContent>
                        </Card>
                    ))
                )}
            </div>
        </div>
    );
};

export default CodeReviewPage;
