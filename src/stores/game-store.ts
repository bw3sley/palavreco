import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";
import { SKIN_IDS, type SkinId } from "@/constants/skins";
import { WORD_PAIRS } from "@/constants/word-pairs";
import {
	answerKey,
	createMatch,
	finishSecretVoting,
	finishVoting,
	type GameConfig,
	goToNextPlayer,
	type Match,
	playAnotherRound,
	startVoting,
} from "@/lib/game";
import { getQuestionTips } from "@/lib/question-tips";
import { drawUnused, shuffle } from "@/lib/random";
import { GAME_KEY, safeStorage } from "@/stores/safe-storage";

interface GameState {
	players: string[];
	config: GameConfig;
	usedPairs: number[];
	/** changes on every match */
	skin: SkinId;
	match: Match | null;

	addPlayer(name: string): void;
	removePlayer(name: string): void;
	updateConfig(changes: Partial<GameConfig>): void;
	startMatch(words?: [string, string]): void;
	endMatch(): void;
	goToNextPlayer(): void;
	playAnotherRound(): void;
	setAnswer(player: number, answer: string): void;
	startVoting(): void;
	castVote(player: number): void;
	finishVoting(mostVoted: number[]): void;
	finishSecretVoting(): void;
}

export const useGameStore = create<GameState>()(
	persist(
		immer((set, get) => {
			function updateMatch(update: (match: Match) => Match) {
				const { match } = get();
				if (match) {
					set({ match: update(match) });
				}
			}

			return {
				players: [],
				config: {
					hasHost: false,
					hostName: "",
					secretVoting: false,
					questions: false,
					notes: false,
					randomStart: true,
				},
				usedPairs: [],
				skin: "leaf",
				match: null,

				addPlayer: (name) =>
					set((state) => {
						state.players.push(name);
					}),

				removePlayer: (name) =>
					set((state) => {
						state.players = state.players.filter((player) => player !== name);
					}),

				updateConfig: (changes) =>
					set((state) => {
						Object.assign(state.config, changes);
					}),

				startMatch: (words) =>
					set((state) => {
						let questions: string[] = [];
						if (!words) {
							const { index, used } = drawUnused(
								WORD_PAIRS.length,
								state.usedPairs,
							);
							const [a, b, ...pairQuestions] = WORD_PAIRS[index];
							state.usedPairs = used;
							words = [a, b];
							if (state.config.questions) {
								questions = shuffle(pairQuestions);
							}
						} else if (state.config.hasHost && state.config.questions) {
							questions = getQuestionTips(...words);
						}
						const others = SKIN_IDS.filter((id) => id !== state.skin);
						state.skin = shuffle(others)[0];
						state.config.hostName = state.config.hostName.trim();
						state.match = createMatch({
							players: [...state.players],
							config: { ...state.config },
							words,
							questions,
						});
					}),

				endMatch: () => set({ match: null }),

				goToNextPlayer: () => updateMatch(goToNextPlayer),
				playAnotherRound: () => updateMatch(playAnotherRound),

				setAnswer: (player, answer) =>
					set(({ match }) => {
						if (match) {
							match.answers[answerKey(match.round, player)] = answer;
						}
					}),

				startVoting: () => updateMatch(startVoting),

				castVote: (player) =>
					set(({ match }) => {
						match?.votes.push(player);
					}),

				finishVoting: (mostVoted) =>
					updateMatch((match) => finishVoting(match, mostVoted)),
				finishSecretVoting: () => updateMatch(finishSecretVoting),
			};
		}),
		{
			name: GAME_KEY,
			version: 3,
			migrate: (saved, version) => {
				const state = saved as GameState;
				if (version === 1) {
					state.config.randomStart = true;
					if (state.match) {
						state.match.config.randomStart = true;
					}
				}
				const { match } = state;
				if (version < 3 && match?.config.hasHost && match.config.questions) {
					match.questions = getQuestionTips(
						match.groupWord,
						match.chameleonWord,
					);
				}
				return state;
			},
			storage: createJSONStorage(() => safeStorage),
		},
	),
);
