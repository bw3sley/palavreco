import { afterEach, describe, expect, it, vi } from "vitest";
import { GAME_KEY, safeStorage, useSaveFailed } from "@/stores/safe-storage";

describe("safe storage", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
		useSaveFailed.setState(false, true);
	});

	it("flags a failed save instead of throwing", () => {
		vi.stubGlobal("localStorage", {
			setItem() {
				throw new Error("QuotaExceededError");
			},
		});
		safeStorage.setItem("palavreco:theme", "dark");
		expect(useSaveFailed.getState()).toBe(false);
		safeStorage.setItem(GAME_KEY, "value");
		vi.stubGlobal("localStorage", { setItem: vi.fn() });
		safeStorage.setItem("palavreco:theme", "dark");
		expect(useSaveFailed.getState()).toBe(true);
		safeStorage.setItem(GAME_KEY, "value");
		expect(useSaveFailed.getState()).toBe(false);
	});
});
