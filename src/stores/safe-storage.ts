import { create } from "zustand";
import type { StateStorage } from "zustand/middleware";

export const GAME_KEY = "palavreco:game";

/** True after a save fails, so the home page can warn that the match won't resume. */
export const useSaveFailed = create(() => false);

/** With no space left or in private mode the game goes on, it just can't be resumed later. */
export const safeStorage: StateStorage = {
	getItem(name) {
		try {
			return localStorage.getItem(name);
		} catch {
			return null;
		}
	},
	setItem(name, value) {
		try {
			localStorage.setItem(name, value);
			if (name === GAME_KEY) {
				useSaveFailed.setState(false, true);
			}
		} catch {
			if (name === GAME_KEY) {
				useSaveFailed.setState(true, true);
			}
		}
	},
	removeItem(name) {
		try {
			localStorage.removeItem(name);
		} catch {}
	},
};
