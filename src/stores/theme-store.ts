import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";
import { safeStorage } from "@/stores/safe-storage";

export type Theme = "light" | "dark" | "system";

interface ThemeState {
	theme: Theme;

	setTheme(theme: Theme): void;
}

export const useThemeStore = create<ThemeState>()(
	persist(
		immer((set) => ({
			theme: "system",

			setTheme: (theme) =>
				set((state) => {
					state.theme = theme;
				}),
		})),
		{
			name: "palavreco:theme",
			version: 1,
			storage: createJSONStorage(() => safeStorage),
		},
	),
);
