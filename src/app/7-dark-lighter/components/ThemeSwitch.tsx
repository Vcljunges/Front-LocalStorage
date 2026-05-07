import { useTheme } from "../context/ThemeProvider";

export const ThemeSwitch = () => {
    const { theme, switchTheme } = useTheme();

    return (
        <div
            className="p-3 text-center cursor-pointer hover:text-lg hover:text-blue-600 hover:scale-110 transition-all duration-300"
            onClick={switchTheme}
        >
            Mudar para tema {theme === "dark" ? "light" : "dark"}
        </div>
    );
};
