import React, { useEffect } from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/component/ui/button";
import { useTheme } from "next-themes";

export const ThemeToggle = () => {
    const { theme, setTheme, resolvedTheme } = useTheme();

    // Force an update of the HTML element class when the theme changes
    useEffect(() => {
        const root = window.document.documentElement;
        root.classList.remove('light', 'dark');
        if (resolvedTheme) {
            root.classList.add(resolvedTheme);
        }
    }, [resolvedTheme]);

    const toggleTheme = () => {
        const newTheme = theme === "dark" || resolvedTheme === "dark" ? "light" : "dark";
        console.log("Changing theme to:", newTheme);
        setTheme(newTheme);
    };

    return (
        <Button
            variant="outline"
            size="icon"
            onClick={toggleTheme}
            className="fixed top-4 right-4 z-50"
            aria-label="Toggle theme"
        >
            <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
        </Button>
    );
};

export default ThemeToggle;
