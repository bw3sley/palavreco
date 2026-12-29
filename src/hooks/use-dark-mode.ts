import { useMedia } from "react-use";
import { useThemeStore } from "@/stores/theme-store";

export function useDarkMode() {
	const theme = useThemeStore((state) => state.theme);
	const isSystemDark = useMedia("(prefers-color-scheme: dark)");
	return theme === "system" ? isSystemDark : theme === "dark";
}
