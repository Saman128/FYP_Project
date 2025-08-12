import { Toaster } from "@/component/ui/toaster";
import { Toaster as Sonner } from "@/component/ui/sonner";
import { TooltipProvider } from "@/component/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { TaskProvider } from "./contexts/TaskContext";
import { LeaveProvider } from "./contexts/LeaveContext";
import { CodeProvider } from "./contexts/CodeContext";
import { ThemeProvider } from "next-themes";
import Layout from "./component/Layout";

import Index from "./pages/Index";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import TasksPage from "./pages/TasksPage";
import MyTasksPage from "./pages/MyTasksPage";
import LeaveRequestsPage from "./pages/LeaveRequestsPage";
import MyLeavePage from "./pages/MyLeavePage";
import UsersPage from "./pages/UsersPage";
import CodeSubmissionPage from "./pages/CodeSubmissionPage";
import CodeReviewPage from "./pages/CodeReviewPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <AuthProvider>
        <TaskProvider>
          <LeaveProvider>
            <CodeProvider>
              <TooltipProvider>
                <Toaster />
                <Sonner />
                <BrowserRouter>
                  <Routes>
                    <Route path="/" element={<Index />} />
                    <Route path="/login" element={<LoginPage />} />

                    {/* Protected routes with Layout */}
                    <Route path="/dashboard" element={
                      <Layout>
                        <DashboardPage />
                      </Layout>
                    } />
                    <Route path="/tasks" element={
                      <Layout requireAdmin={true}>
                        <TasksPage />
                      </Layout>
                    } />
                    <Route path="/my-tasks" element={
                      <Layout>
                        <MyTasksPage />
                      </Layout>
                    } />
                    <Route path="/leave-requests" element={
                      <Layout requireAdmin={true}>
                        <LeaveRequestsPage />
                      </Layout>
                    } />
                    <Route path="/leave" element={
                      <Layout>
                        <MyLeavePage />
                      </Layout>
                    } />
                    <Route path="/users" element={
                      <Layout requireAdmin={true}>
                        <UsersPage />
                      </Layout>
                    } />
                    <Route path="/code" element={
                      <Layout>
                        <CodeSubmissionPage />
                      </Layout>
                    } />
                    <Route path="/code-review" element={
                      <Layout requireAdmin={true}>
                        <CodeReviewPage />
                      </Layout>
                    } />

                    {/* Catch-all route */}
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </BrowserRouter>
              </TooltipProvider>
            </CodeProvider>
          </LeaveProvider>
        </TaskProvider>
      </AuthProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
