import { GENERAL_QUESTIONS } from "@/constants/general-questions";
import { WORD_PAIRS } from "@/constants/word-pairs";
import { normalize } from "@/lib/text";

export function getQuestionTips(wordA: string, wordB: string) {
	const first = normalize(wordA);
	const second = normalize(wordB);
	const pair = WORD_PAIRS.find(
		([a, b]) =>
			(normalize(a) === first && normalize(b) === second) ||
			(normalize(a) === second && normalize(b) === first),
	);
	return pair ? pair.slice(2) : GENERAL_QUESTIONS.slice(0, 3);
}
