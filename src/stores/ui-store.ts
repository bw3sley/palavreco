import { create } from "zustand";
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
	/** changes on every restart, so the match page starts clean */
	matchKey: number;

	goTo(page: PageId): void;
	openDialog(dialog: DialogId): void;
	closeDialog(): void;
	/** With a host, asks for the words first; otherwise the app draws them. */
	startNewMatch(): void;
	endMatch(): void;
}

export const useUiStore = create<UiState>()((set, get) => ({
	page: "home",
	dialog: null,
	matchKey: 0,

	goTo: (page) => set({ page, dialog: null }),
	openDialog: (dialog) => set({ dialog }),
	closeDialog: () => set({ dialog: null }),

	startNewMatch: () => {
		const { match, config, startMatch } = useGameStore.getState();
		const restart = get().page === "match" ? match : null;
		if (restart) {
			useGameStore.setState({
				players: restart.players,
				config: restart.config,
			});
		}
		if ((restart?.config ?? config).hasHost) {
			get().goTo("words");
			return;
		}
		startMatch();
		set((state) => ({
			matchKey: state.matchKey + 1,
			page: "match",
			dialog: null,
		}));
	},

	endMatch: () => {
		useGameStore.getState().endMatch();
		get().goTo("home");
	},
}));
