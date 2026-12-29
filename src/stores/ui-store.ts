import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { useGameStore } from "@/stores/game-store";

export type PageId = "home" | "help" | "players" | "config" | "words" | "match";

export type DialogId =
	| "menu"
	| "theme"
	| "help"
	| "answers"
	| "tips"
	| "restart"
	| "end-match";

interface UiState {
	page: PageId;
	dialog: DialogId | null;

	goTo(page: PageId): void;
	openDialog(dialog: DialogId): void;
	closeDialog(): void;
	/** With a host, asks for the words first; otherwise the app draws them. */
	startNewMatch(): void;
	endMatch(): void;
}

export const useUiStore = create<UiState>()(
	immer((set, get) => ({
		page: "home",
		dialog: null,

		goTo: (page) => set({ page, dialog: null }),
		openDialog: (dialog) => set({ dialog }),
		closeDialog: () => set({ dialog: null }),

		startNewMatch: () => {
			const { config, startRandomMatch } = useGameStore.getState();
			if (config.hasHost) {
				get().goTo("words");
				return;
			}
			startRandomMatch();
			get().goTo("match");
		},

		endMatch: () => {
			useGameStore.getState().endMatch();
			get().goTo("home");
		},
	})),
);
