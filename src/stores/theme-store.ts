import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { safeStorage } from "@/stores/safe-storage";

export type Theme = "light" | "dark" | "system";

interface ThemeState {
	theme: Theme;

	setTheme(theme: Theme): void;
}

export const useThemeStore = create<ThemeState>()(
	persist(
		(set) => ({
			theme: "system",

			setTheme: (theme) => set({ theme }),
		}),
		{
			name: "palavreco:theme",
			version: 1,
			storage: createJSONStorage(() => safeStorage),
		},
	),
);
