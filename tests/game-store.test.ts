import { beforeEach, describe, expect, it, vi } from "vitest";
import { getQuestion } from "@/lib/game";
import { getQuestionTips } from "@/lib/question-tips";
import { useGameStore } from "@/stores/game-store";

const initialState = useGameStore.getInitialState();

function game() {
	return useGameStore.getState();
}

beforeEach(() => {
	useGameStore.setState(initialState, true);
	["Ana", "Bruno", "Lúcia"].forEach((name) => game().addPlayer(name));
});

describe("game store", () => {
	it("draws a new pair and changes the skin on every match", () => {
		game().startRandomMatch();
		const { skin } = game();
		game().startRandomMatch();
		expect(new Set(game().usedPairs).size).toBe(2);
		expect(game().skin).not.toBe(skin);
	});

	it("only adds questions when they are on", () => {
		game().startRandomMatch();
		expect(game().match?.questions).toEqual([]);
		game().updateConfig({ questions: true });
		game().startRandomMatch();
		const match = game().match!;
		const tips = getQuestionTips(match.groupWord, match.chameleonWord);
		expect(match.questions.toSorted()).toEqual(tips.toSorted());
		expect(getQuestion(match, 6)).toBe(getQuestion(match, 1));
	});

	it("keeps players and options when the match ends", () => {
		game().updateConfig({ secretVoting: true });
		game().startMatch(["praia", "piscina"]);
		game().endMatch();
		expect(game().match).toBeNull();
		expect(game().players).toEqual(["Ana", "Bruno", "Lúcia"]);
		expect(game().config.secretVoting).toBe(true);
	});

	it("doesn't change the running match when the players change", () => {
		game().startMatch(["praia", "piscina"]);
		game().removePlayer("Ana");
		expect(game().match?.players).toEqual(["Ana", "Bruno", "Lúcia"]);
	});

	it("keeps playing when the storage is full", () => {
		vi.stubGlobal("localStorage", {
			setItem: () => {
				throw new Error("QuotaExceededError");
			},
		});
		game().startMatch(["praia", "piscina"]);
		game().goToNextPlayer();
		expect(game().match?.turn).toBe(1);
		vi.unstubAllGlobals();
	});
});
