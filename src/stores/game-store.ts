import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";
import { GENERAL_QUESTIONS } from "@/constants/general-questions";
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
import { drawUnused, shuffle } from "@/lib/random";
import { safeStorage } from "@/stores/safe-storage";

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
	/** Words come from the host. */
	startMatch(words: [string, string], questions?: string[]): void;
	/** Words come from the app. */
	startRandomMatch(): void;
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

				startMatch: (words, questions = []) =>
					set((state) => {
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

				startRandomMatch: () => {
					const { usedPairs, config, startMatch } = get();
					const { index, used } = drawUnused(WORD_PAIRS.length, usedPairs);
					const [wordA, wordB, ...questions] = WORD_PAIRS[index];
					set({ usedPairs: used });
					startMatch(
						[wordA, wordB],
						config.questions
							? [...shuffle(questions), ...shuffle(GENERAL_QUESTIONS)]
							: [],
					);
				},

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
			name: "palavreco:game",
			version: 2,
			migrate: (saved, version) => {
				const state = saved as GameState;
				if (version === 1) {
					state.config.randomStart = true;
					if (state.match) {
						state.match.config.randomStart = true;
					}
				}
				return state;
			},
			storage: createJSONStorage(() => safeStorage),
		},
	),
);
