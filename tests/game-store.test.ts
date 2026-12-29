import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getQuestion } from "@/lib/game";
import { getQuestionTips } from "@/lib/question-tips";
import { useGameStore } from "@/stores/game-store";
import { useUiStore } from "@/stores/ui-store";

const initialState = useGameStore.getInitialState();

function game() {
	return useGameStore.getState();
}

afterEach(() => {
	vi.unstubAllGlobals();
});

beforeEach(() => {
	vi.stubGlobal("localStorage", { setItem: vi.fn() });
	useUiStore.setState(useUiStore.getInitialState(), true);
	useGameStore.setState(initialState, true);
	["Ana", "Bruno", "Lúcia"].forEach((name) => game().addPlayer(name));
});

describe("game store", () => {
	it.each([3, 12])(
		"restarts with the original %i players after abandoning setup",
		(count) => {
			for (let i = 3; i < count; i++) {
				game().addPlayer(String(i));
			}
			const ui = useUiStore.getState;
			ui().startNewMatch();
			const original = game().match!;
			const key = ui().matchKey;
			ui().goTo("home");
			ui().goTo("players");
			game().players.forEach((name) => game().removePlayer(name));
			game().updateConfig({ hasHost: true });
			ui().goTo("home");
			ui().goTo("match");
			ui().startNewMatch();
			expect(ui().matchKey).toBe(key + 1);
			expect(game().match?.players).toEqual(original.players);
			expect(game().match?.config).toEqual(original.config);
		},
	);

	it("saves the drawn pair and match together", () => {
		const setItem = vi.fn();
		vi.stubGlobal("localStorage", { setItem });
		game().startMatch();
		expect(setItem).toHaveBeenCalledTimes(1);
	});

	it("draws a new pair and changes the skin on every match", () => {
		game().startMatch();
		const { skin } = game();
		game().startMatch();
		expect(new Set(game().usedPairs).size).toBe(2);
		expect(game().skin).not.toBe(skin);
	});

	it("only adds questions when they are on", () => {
		game().startMatch();
		expect(game().match?.questions).toEqual([]);
		game().updateConfig({ questions: true });
		game().startMatch();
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
	});
});
