import React, { useEffect } from "react";
import LoginForm from "@/component/auth/Login Form";
import Layout from "@/component/Layout";
import ThemeToggle from "@/component/ThemeToggle";

const LoginPage: React.FC = () => {
    // Force an initial theme check when the page loads
    useEffect(() => {
        // This is just to force a re-render that will apply the correct theme
        document.documentElement.classList.contains('dark');
    }, []);

    return (
        <Layout requireAuth={false}>
            <ThemeToggle />
            <LoginForm />
        </Layout>
    );
};

export default LoginPage;
