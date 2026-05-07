import { useTheme } from "../context/ThemeProvider";

type Props = {
    label: string;
};

export const Button = ({ label }: Props) => {
    const { theme, switchTheme } = useTheme();

    return (
        <button onClick={switchTheme} className={theme === "light" ? "border px-4 py-3 rounded cursor-pointer hover:scale-110 hover:bg-black/10 hover:border-black/10 active:scale-90" : "border px-4 py-3 rounded cursor-pointer hover:scale-110 hover:bg-white/10 hover:border-white/10 active:scale-90"}>{label}</button>
    );
}
