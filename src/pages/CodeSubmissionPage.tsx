import React from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useCode } from "@/contexts/CodeContext";
import CodeWorkspace from "@/component/code/CodeWorkspace";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/component/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/component/ui/card";

const CodeSubmissionPage: React.FC = () => {
    const { user } = useAuth();
    const { addSubmission, getUserSubmissions } = useCode();

    if (!user) return null;

    const userSubmissions = getUserSubmissions(user.id);

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Code Workspace</h1>

            <Tabs defaultValue="new">
                <TabsList>
                    <TabsTrigger value="new">New Submission</TabsTrigger>
                    <TabsTrigger value="history">Your Submissions</TabsTrigger>
                </TabsList>

                <TabsContent value="new" className="mt-4">
                    <CodeWorkspace onSubmit={addSubmission} />
                </TabsContent>

                <TabsContent value="history" className="mt-4">
                    <div className="space-y-6">
                        {userSubmissions.length === 0 ? (
                            <Card>
                                <CardHeader>
                                    <CardTitle>No submissions yet</CardTitle>
                                    <CardDescription>
                                        You haven't submitted any code yet. Go to the New Submission tab to get started.
                                    </CardDescription>
                                </CardHeader>
                            </Card>
                        ) : (
                            userSubmissions.map((submission) => (
                                <Card key={submission.id} className="mb-4">
                                    <CardHeader>
                                        <CardTitle className="flex justify-between items-center">
                                            <span>{submission.title}</span>
                                            <span className={`text-sm px-2 py-1 rounded-full ${submission.status === "approved" ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200" :
                                                submission.status === "rejected" ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200" :
                                                    "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                                                }`}>
                                                {submission.status}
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
                                        />
                                    </CardContent>
                                </Card>
                            ))
                        )}
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    );
};

export default CodeSubmissionPage;
