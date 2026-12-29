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

	it("keeps host suggestions across turns and restores host setup for replay", () => {
		game().updateConfig({ hasHost: true, hostName: "Sam", questions: true });
		game().startMatch(["Pizza", "Praia"]);
		const tips = game().match!.questions;
		expect(new Set(tips).size).toBe(3);
		expect(getQuestion(game().match!)).toBeUndefined();
		game().goToNextPlayer();
		expect(game().match?.questions).toEqual(tips);
		game().updateConfig({ hasHost: false, hostName: "" });
		const ui = useUiStore.getState();
		ui.goTo("match");
		ui.startNewMatch();
		expect(useUiStore.getState().page).toBe("words");
		expect(game().config.hostName).toBe("Sam");
		game().updateConfig({ questions: false });
		game().startMatch(["Pizza", "Praia"]);
		expect(game().match?.questions).toEqual([]);
	});

	it.each([1, 2])("restores host tips from version %i", async (version) => {
		game().updateConfig({ hasHost: true, questions: true });
		game().startMatch(["Pizza", "Praia"]);
		const saved = JSON.parse(JSON.stringify(game()));
		saved.match.questions = [];
		if (version === 1) {
			delete saved.config.randomStart;
			delete saved.match.config.randomStart;
		}
		const migrated = await useGameStore.persist.getOptions().migrate!(
			saved,
			version,
		);
		expect(migrated).toMatchObject({
			config: { randomStart: true },
			match: {
				config: { randomStart: true },
				questions: [expect.any(String), expect.any(String), expect.any(String)],
			},
		});
	});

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
