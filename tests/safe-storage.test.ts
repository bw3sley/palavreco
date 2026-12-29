import { afterEach, describe, expect, it, vi } from "vitest";
import { safeStorage, useSaveFailed } from "@/stores/safe-storage";

describe("safe storage", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("flags a failed save instead of throwing", () => {
		vi.stubGlobal("localStorage", {
			setItem() {
				throw new Error("QuotaExceededError");
			},
		});
		expect(() => safeStorage.setItem("key", "value")).not.toThrow();
		expect(useSaveFailed.getState()).toBe(true);
	});
});
