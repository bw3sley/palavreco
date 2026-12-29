import type { StateStorage } from "zustand/middleware";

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
		} catch {}
	},
	removeItem(name) {
		try {
			localStorage.removeItem(name);
		} catch {}
	},
};
