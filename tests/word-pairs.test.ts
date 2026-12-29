import { describe, expect, it } from "vitest";
import { GENERAL_QUESTIONS } from "@/constants/general-questions";
import { WORD_PAIRS } from "@/constants/word-pairs";
import { getQuestionTips } from "@/lib/question-tips";
import { isSameText } from "@/lib/text";

describe("word pairs", () => {
	it("offers five distinct host tips for every pair in either order", () => {
		for (const [a, b, ...questions] of WORD_PAIRS) {
			expect(new Set(questions).size).toBe(5);
			expect(getQuestionTips(a, b)).toEqual(questions);
			expect(getQuestionTips(b.toUpperCase(), ` ${a} `)).toEqual(questions);
		}
	});

	it("uses general questions for a custom pair", () => {
		expect(getQuestionTips("Pizza", "Praia", () => 0)).toEqual(
			GENERAL_QUESTIONS.slice(1, 4),
		);
	});

	it("has enough content to not repeat in one night", () => {
		expect(WORD_PAIRS.length).toBeGreaterThanOrEqual(100);
		expect(GENERAL_QUESTIONS).toHaveLength(15);
		expect(new Set(GENERAL_QUESTIONS).size).toBe(15);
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
