import { describe, expect, it } from "vitest";
import { GENERAL_QUESTIONS } from "@/constants/general-questions";
import { WORD_PAIRS } from "@/constants/word-pairs";
import { isSameText } from "@/lib/text";

describe("word pairs", () => {
	it("has enough content to not repeat in one night", () => {
		expect(WORD_PAIRS.length).toBeGreaterThanOrEqual(100);
		expect(GENERAL_QUESTIONS.length).toBeGreaterThanOrEqual(10);
	});

	it("has no repeated pairs", () => {
		const keys = WORD_PAIRS.map(([a, b]) => [a, b].toSorted().join("|"));
		expect(new Set(keys).size).toBe(WORD_PAIRS.length);
	});

	it("has different words and questions that don't give them away", () => {
		for (const [a, b, ...questions] of WORD_PAIRS) {
			expect(isSameText(a, b), a).toBe(false);
			for (const question of questions) {
				expect(question).toMatch(/\?$/);
				const words = question.toLowerCase().split(/[^\p{L}]+/u);
				expect(words).not.toContain(a.toLowerCase());
				expect(words).not.toContain(b.toLowerCase());
			}
		}
	});
});
