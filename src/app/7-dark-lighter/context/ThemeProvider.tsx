"use client";

import { ReactNode, useState, useEffect, createContext, useContext } from "react";

type Theme = "dark" | "light";

type ThemeContextType = {
    theme: Theme;
    switchTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType | null>(null);

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error("useTheme must be used within a ThemeProvider");
    }
    return context;
};

type Props = {
    children: ReactNode;
};

export function ThemeProvider({ children }: Props) {

    const [theme, setThemeState] = useState<Theme>("dark");

    useEffect(() => {
        const storedTheme = localStorage.getItem("theme") as Theme | null;
        if (storedTheme) {
            setThemeState(storedTheme);
        }
    }, []);

    const switchTheme = () => setThemeState((prev) => {
        const newTheme = prev === "dark" ? "light" : "dark";
        localStorage.setItem("theme", newTheme);
        return newTheme;
    });

    return (
        <ThemeContext.Provider value={{ theme, switchTheme }}>
            <div className={`w-full min-h-screen ${theme === "dark" ? "bg-black text-white" : "bg-white text-black"}`}>
                {children}
            </div>
        </ThemeContext.Provider>
    );
}