import { describe, expect, it } from "vitest";
import {
	createMatch,
	finishSecretVoting,
	finishVoting,
	getCandidates,
	getQuestion,
	getRoundOrder,
	getWord,
	goToNextPlayer,
	isChameleonCaught,
	type Match,
	playAnotherRound,
	startVoting,
} from "@/lib/game";

function newMatch(randomStart = true, rng = Math.random) {
	return createMatch(
		{
			players: ["Ana", "Bruno", "Lúcia", "Rafa"],
			config: {
				hasHost: false,
				hostName: "",
				secretVoting: true,
				questions: true,
				notes: false,
				randomStart,
			},
			words: ["horta", "floresta"],
			questions: ["a?", "b?"],
		},
		rng,
	);
}

function passEverybody(match: Match) {
	return match.players.reduce(goToNextPlayer, match);
}

describe("words", () => {
	it("gives a different word to a single player, who can be anyone", () => {
		const chameleons = new Set<number>();
		const words = new Set<string>();
		for (const draw of [0, 0.25, 0.5, 0.75]) {
			const match = newMatch(true, () => draw);
			const different = match.players.filter(
				(_, player) => getWord(match, player) !== match.groupWord,
			);
			expect(different).toHaveLength(1);
			chameleons.add(match.chameleon);
			words.add(match.chameleonWord);
		}
		expect(chameleons.size).toBe(4);
		expect(words.size).toBe(2);
	});
});

describe("rounds", () => {
	it("keeps the word order every round when the draw is off", () => {
		const first = passEverybody(newMatch(false, () => 0.8));
		expect(first.firstPlayer).toBe(0);
		expect(getRoundOrder(first)).toEqual([0, 1, 2, 3]);
		expect(getRoundOrder(playAnotherRound(first))).toEqual([0, 1, 2, 3]);
	});

	it("draws the first speaker when enabled", () => {
		expect(getRoundOrder(newMatch(true, () => 0.8))).toEqual([3, 0, 1, 2]);
	});

	it("goes from words to round to round end", () => {
		const round = passEverybody(newMatch());
		expect(round.phase).toBe("round");
		expect(getRoundOrder(round).toSorted()).toEqual([0, 1, 2, 3]);
		expect(passEverybody(round).phase).toBe("round-end");
	});

	it("starts each round with the next player and the next question", () => {
		const first = passEverybody(newMatch());
		const second = playAnotherRound(first);
		expect(getRoundOrder(second)[0]).toBe(getRoundOrder(first)[1]);
		expect(getQuestion(second)).toBe("b?");
		expect(getQuestion(playAnotherRound(second))).toBe("a?");
	});
});

describe("voting", () => {
	const voting: Match = { ...startVoting(newMatch()), chameleon: 1 };

	it("doesn't let players vote for themselves", () => {
		expect(getCandidates(voting, 0)).toEqual([1, 2, 3]);
	});

	it("ends with the most voted player", () => {
		const caught = finishSecretVoting({ ...voting, votes: [1, 0, 1, 1] });
		expect(caught.phase).toBe("result");
		expect(isChameleonCaught(caught)).toBe(true);

		const escaped = finishSecretVoting({ ...voting, votes: [2, 2, 1, 2] });
		expect(isChameleonCaught(escaped)).toBe(false);
	});

	it("plays one more round and votes among the tied after a tie", () => {
		const tie = finishSecretVoting({ ...voting, votes: [1, 0, 1, 0] });
		expect(tie.phase).toBe("tie");

		const secondVoting = passEverybody(playAnotherRound(tie));
		expect(secondVoting.phase).toBe("voting");
		expect(secondVoting.votes).toEqual([]);
		expect(getCandidates(secondVoting)).toEqual([0, 1]);
		expect(getCandidates(secondVoting, 0)).toEqual([1]);
		expect(isChameleonCaught(finishVoting(secondVoting, [1]))).toBe(true);
	});

	it("lets the chameleon escape after a second tie", () => {
		const tied: Match = { ...voting, tied: [0, 1] };
		const result = finishVoting(tied, [0, 1]);
		expect(result.phase).toBe("result");
		expect(isChameleonCaught(result)).toBe(false);
	});
});
