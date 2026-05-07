import type { ReactNode } from "react";
import { useTheme } from "../context/ThemeProvider";

type Props = {
    children: ReactNode;
};

export default function Container({ children }: Props) {
    const { theme } = useTheme();
    
    return (
        <div className={theme === "dark" ? "w-full min-h-screen bg-black text-white" : "w-full min-h-screen bg-white text-black"}>
            <div className="container mx-auto p-4">
                {children}
            </div>
        </div>
    );
};
