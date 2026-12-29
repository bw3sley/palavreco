import { describe, expect, it } from "vitest";
import { drawUnused, shuffle } from "@/lib/random";

describe("drawUnused", () => {
	it("doesn't repeat until the list ends, nor right after it restarts", () => {
		let used: number[] = [];
		for (let i = 0; i < 5; i++) {
			used = drawUnused(5, used).used;
		}
		expect(new Set(used).size).toBe(5);

		const restarted = drawUnused(5, used);
		expect(restarted.index).not.toBe(used.at(-1));
		expect(restarted.used).toEqual([restarted.index]);
	});
});

describe("shuffle", () => {
	it("keeps every item and the original list", () => {
		const list = [1, 2, 3, 4];
		expect(shuffle(list, () => 0)).toEqual([2, 3, 4, 1]);
		expect(list).toEqual([1, 2, 3, 4]);
	});
});
