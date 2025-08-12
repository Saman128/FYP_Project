
import React, { useState } from "react";
import { Button } from "@/component/ui/button";
import { Textarea } from "@/component/ui/textarea";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/component/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "@/component/ui/use-toast";

interface CodeSubmission {
    id: string;
    userId: string;
    userName: string;
    code: string;
    language: string;
    title: string;
    description: string;
    status: "pending" | "approved" | "rejected";
    feedback?: string;
    createdAt: Date;
    reviewedAt?: Date;
}

interface CodeWorkspaceProps {
    submission?: CodeSubmission;
    readOnly?: boolean;
    onSubmit?: (submission: Partial<CodeSubmission>) => void;
    onReview?: (id: string, status: "approved" | "rejected", feedback: string) => void;
}

const CodeWorkspace: React.FC<CodeWorkspaceProps> = ({
    submission,
    readOnly = false,
    onSubmit,
    onReview
}) => {
    const { user } = useAuth();
    const [code, setCode] = useState(submission?.code || "");
    const [title, setTitle] = useState(submission?.title || "");
    const [description, setDescription] = useState(submission?.description || "");
    const [language, setLanguage] = useState(submission?.language || "javascript");
    const [feedback, setFeedback] = useState(submission?.feedback || "");

    const handleSubmit = () => {
        if (!code.trim()) {
            toast({
                title: "Error",
                description: "Code cannot be empty",
                variant: "destructive",
            });
            return;
        }

        if (!title.trim()) {
            toast({
                title: "Error",
                description: "Title is required",
                variant: "destructive",
            });
            return;
        }

        onSubmit?.({
            code,
            title,
            description,
            language,
            userId: user?.id || "",
            userName: user?.name || "",
            status: "pending",
            createdAt: new Date(),
        });

        toast({
            title: "Success",
            description: "Code submitted for review",
        });
    };

    const handleReview = (status: "approved" | "rejected") => {
        if (submission?.id) {
            onReview?.(submission.id, status, feedback);
            toast({
                title: "Review Submitted",
                description: `Submission ${status}`,
            });
        }
    };

    return (
        <Card className="w-full">
            <CardHeader>
                <CardTitle className="flex justify-between items-center">
                    {readOnly ? (
                        <span>{submission?.title || "Code Submission"}</span>
                    ) : (
                        <input
                            type="text"
                            placeholder="Title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full border-none bg-background px-0 py-1 text-xl font-semibold focus:outline-none focus:ring-0"
                            disabled={readOnly}
                        />
                    )}

                    <div className="flex items-center space-x-2">
                        <span className="text-sm text-muted-foreground">Language:</span>
                        <select
                            value={language}
                            onChange={(e) => setLanguage(e.target.value)}
                            className="text-sm border rounded px-2 py-1"
                            disabled={readOnly}
                        >
                            <option value="javascript">JavaScript</option>
                            <option value="typescript">TypeScript</option>
                            <option value="html">HTML</option>
                            <option value="css">CSS</option>
                            <option value="python">Python</option>
                            <option value="java">Java</option>
                        </select>
                    </div>
                </CardTitle>

                {!readOnly && (
                    <Textarea
                        placeholder="Description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="resize-none h-20"
                    />
                )}

                {readOnly && description && (
                    <p className="text-sm text-muted-foreground">{description}</p>
                )}
            </CardHeader>

            <CardContent>
                <Textarea
                    placeholder="Write your code here..."
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="font-mono resize-none h-60 text-sm"
                    disabled={readOnly}
                />

                {readOnly && submission?.status !== "pending" && (
                    <div className="mt-4 border-t pt-4">
                        <h4 className="font-medium mb-2">Feedback</h4>
                        <p className="text-sm">{submission?.feedback || "No feedback provided."}</p>
                    </div>
                )}

                {readOnly && submission?.status === "pending" && onReview && (
                    <div className="mt-4 border-t pt-4">
                        <h4 className="font-medium mb-2">Provide Feedback</h4>
                        <Textarea
                            placeholder="Write your feedback here..."
                            value={feedback}
                            onChange={(e) => setFeedback(e.target.value)}
                            className="resize-none h-20 text-sm"
                        />
                    </div>
                )}
            </CardContent>

            <CardFooter className="flex justify-between">
                {readOnly ? (
                    <div className="flex items-center">
                        <span className="text-sm mr-2">Status:</span>
                        <span className={`text-sm font-medium px-2 py-1 rounded-full ${submission?.status === "approved" ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200" :
                            submission?.status === "rejected" ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200" :
                                "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                            }`}>
                            {submission?.status || "Pending"}
                        </span>
                    </div>
                ) : (
                    <span className="text-sm text-muted-foreground">
                        Your submission will be reviewed by an admin
                    </span>
                )}

                {!readOnly && (
                    <Button onClick={handleSubmit}>
                        Submit Code
                    </Button>
                )}

                {readOnly && submission?.status === "pending" && onReview && (
                    <div className="flex space-x-2">
                        <Button variant="destructive" onClick={() => handleReview("rejected")}>
                            Reject
                        </Button>
                        <Button variant="default" onClick={() => handleReview("approved")}>
                            Approve
                        </Button>
                    </div>
                )}
            </CardFooter>
        </Card>
    );
};

export default CodeWorkspace;
