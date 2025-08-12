
import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { toast } from "@/component/ui/use-toast";
import { useAuth } from "./AuthContext";

export interface CodeSubmission {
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

interface CodeContextType {
    submissions: CodeSubmission[];
    addSubmission: (submission: Partial<CodeSubmission>) => void;
    reviewSubmission: (id: string, status: "approved" | "rejected", feedback: string) => void;
    getUserSubmissions: (userId: string) => CodeSubmission[];
    getPendingSubmissions: () => CodeSubmission[];
    getSubmissionById: (id: string) => CodeSubmission | undefined;
}

const CodeContext = createContext<CodeContextType | undefined>(undefined);

// Initial mock data
const MOCK_SUBMISSIONS: CodeSubmission[] = [
    {
        id: "1",
        userId: "2",
        userName: "Regular User",
        code: "function helloWorld() {\n  console.log('Hello World');\n}",
        language: "javascript",
        title: "Hello World Function",
        description: "A simple function that prints 'Hello World' to the console",
        status: "approved",
        feedback: "Good job! Simple and clear implementation.",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3), // 3 days ago
        reviewedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), // 2 days ago
    },
    {
        id: "2",
        userId: "2",
        userName: "Regular User",
        code: "function calculateSum(a, b) {\n  return a + b;\n}",
        language: "javascript",
        title: "Calculate Sum",
        description: "A function that adds two numbers and returns the result",
        status: "pending",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
    },
];

export const CodeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [submissions, setSubmissions] = useState<CodeSubmission[]>([]);
    const { user } = useAuth();

    useEffect(() => {
        // Load from localStorage or use mock data
        const storedSubmissions = localStorage.getItem("codeSubmissions");
        if (storedSubmissions) {
            try {
                const parsedSubmissions = JSON.parse(storedSubmissions);
                // Convert string dates back to Date objects
                const processedSubmissions = parsedSubmissions.map((sub: any) => ({
                    ...sub,
                    createdAt: new Date(sub.createdAt),
                    reviewedAt: sub.reviewedAt ? new Date(sub.reviewedAt) : undefined,
                }));
                setSubmissions(processedSubmissions);
            } catch (error) {
                console.error("Failed to parse stored submissions", error);
                setSubmissions(MOCK_SUBMISSIONS);
            }
        } else {
            setSubmissions(MOCK_SUBMISSIONS);
        }
    }, []);

    // Save to localStorage whenever submissions change
    useEffect(() => {
        if (submissions.length > 0) {
            localStorage.setItem("codeSubmissions", JSON.stringify(submissions));
        }
    }, [submissions]);

    const addSubmission = (submission: Partial<CodeSubmission>) => {
        if (!user) {
            toast({
                title: "Error",
                description: "You must be logged in to submit code",
                variant: "destructive",
            });
            return;
        }

        const newSubmission: CodeSubmission = {
            id: Date.now().toString(),
            userId: user.id,
            userName: user.name,
            code: submission.code || "",
            language: submission.language || "javascript",
            title: submission.title || "Untitled",
            description: submission.description || "",
            status: "pending",
            createdAt: new Date(),
        };

        setSubmissions(prev => [...prev, newSubmission]);

        toast({
            title: "Success",
            description: "Your code has been submitted for review",
        });
    };

    const reviewSubmission = (id: string, status: "approved" | "rejected", feedback: string) => {
        setSubmissions(prev => prev.map(sub => {
            if (sub.id === id) {
                return {
                    ...sub,
                    status,
                    feedback,
                    reviewedAt: new Date(),
                };
            }
            return sub;
        }));
    };

    const getUserSubmissions = (userId: string) => {
        return submissions.filter(sub => sub.userId === userId);
    };

    const getPendingSubmissions = () => {
        return submissions.filter(sub => sub.status === "pending");
    };

    const getSubmissionById = (id: string) => {
        return submissions.find(sub => sub.id === id);
    };

    return (
        <CodeContext.Provider value={{
            submissions,
            addSubmission,
            reviewSubmission,
            getUserSubmissions,
            getPendingSubmissions,
            getSubmissionById,
        }}>
            {children}
        </CodeContext.Provider>
    );
};

export const useCode = () => {
    const context = useContext(CodeContext);
    if (context === undefined) {
        throw new Error("useCode must be used within a CodeProvider");
    }
    return context;
};
