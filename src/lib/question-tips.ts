import { GENERAL_QUESTIONS } from "@/constants/general-questions";
import { WORD_PAIRS } from "@/constants/word-pairs";
import { shuffle, type Rng } from "@/lib/random";
import { normalize } from "@/lib/text";

export function getQuestionTips(
	wordA: string,
	wordB: string,
	rng: Rng = Math.random,
) {
	const first = normalize(wordA);
	const second = normalize(wordB);
	const pair = WORD_PAIRS.find(
		([a, b]) =>
			(normalize(a) === first && normalize(b) === second) ||
			(normalize(a) === second && normalize(b) === first),
	);
	return pair ? pair.slice(2) : shuffle(GENERAL_QUESTIONS, rng).slice(0, 3);
}
