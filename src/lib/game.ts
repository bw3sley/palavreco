import { randomIndex, type Rng, shuffle } from "@/lib/random";

export const MIN_PLAYERS = 3;
export const MAX_PLAYERS = 12;

export interface GameConfig {
	/** someone outside the match picks the words and coordinates */
	hasHost: boolean;
	hostName: string;
	secretVoting: boolean;
	questions: boolean;
	notes: boolean;
	randomStart: boolean;
}

export type MatchPhase =
	| "word"
	| "round"
	| "round-end"
	| "voting"
	| "tie"
	| "result";

export interface MatchSetup {
	players: string[];
	config: GameConfig;
	/** Round questions or optional suggestions for the host. */
	questions: string[];
}

export interface Match extends MatchSetup {
	/** players are always referred to by their index */
	chameleon: number;
	chameleonWord: string;
	groupWord: string;
	phase: MatchPhase;
	/** how many people have already played in this phase */
	turn: number;
	firstPlayer: number;
	round: number;
	/** see `answerKey` */
	answers: Record<string, string>;
	/** secret voting: position is who voted, value is for whom */
	votes: number[];
	/** set after the first tie */
	tied: number[] | null;
	mostVoted: number[];
}

export function createMatch(
	{ words, ...setup }: MatchSetup & { words: [string, string] },
	rng: Rng = Math.random,
): Match {
	const [chameleonWord, groupWord] = shuffle(words, rng);
	return {
		...setup,
		chameleon: randomIndex(setup.players.length, rng),
		chameleonWord,
		groupWord,
		phase: "word",
		turn: 0,
		firstPlayer: setup.config.randomStart
			? randomIndex(setup.players.length, rng)
			: 0,
		round: 1,
		answers: {},
		votes: [],
		tied: null,
		mostVoted: [],
	};
}

export function getWord(match: Match, player: number) {
	return player === match.chameleon ? match.chameleonWord : match.groupWord;
}

/** Only a random start rotates between rounds. */
export function getRoundOrder({ players, firstPlayer, round, config }: Match) {
	const start = config.randomStart ? firstPlayer + round - 1 : 0;
	return players.map((_, i) => (start + i) % players.length);
}

export function getQuestion(
	{ config, questions, round: currentRound }: Match,
	round = currentRound,
): string | undefined {
	if (config.hasHost || !questions.length) {
		return undefined;
	}
	return questions[(round - 1) % questions.length];
}

export function answerKey(round: number, player: number) {
	return `${round}-${player}`;
}

export function startVoting(match: Match): Match {
	return { ...match, phase: "voting", turn: 0, votes: [] };
}

export function playAnotherRound(match: Match): Match {
	return { ...match, phase: "round", turn: 0, round: match.round + 1 };
}

export function goToNextPlayer(match: Match): Match {
	if (match.turn + 1 < match.players.length) {
		return { ...match, turn: match.turn + 1 };
	}
	if (match.phase === "word") {
		return { ...match, phase: "round", turn: 0 };
	}
	// after a tie there is a single extra round, with no choice
	return match.tied
		? startVoting(match)
		: { ...match, phase: "round-end", turn: 0 };
}

/** Who this voter (or the whole group, in open voting) can vote for. */
export function getCandidates({ tied, players }: Match, voter?: number) {
	return (tied ?? players.map((_, i) => i)).filter((i) => i !== voter);
}

/** Players who got votes, most voted first. */
export function countVotes({ players, votes }: Match) {
	return players
		.map((_, player) => ({
			player,
			voters: votes.flatMap((vote, i) => (vote === player ? [i] : [])),
		}))
		.filter(({ voters }) => voters.length)
		.sort((a, b) => b.voters.length - a.voters.length);
}

export function finishVoting(match: Match, mostVoted: number[]): Match {
	return mostVoted.length > 1 && !match.tied
		? { ...match, mostVoted, tied: mostVoted, phase: "tie" }
		: { ...match, mostVoted, phase: "result" };
}

export function finishSecretVoting(match: Match): Match {
	const tally = countVotes(match);
	const highest = tally[0].voters.length;
	return finishVoting(
		match,
		tally
			.filter(({ voters }) => voters.length === highest)
			.map(({ player }) => player),
	);
}

export function isChameleonCaught({ mostVoted, chameleon }: Match) {
	return mostVoted.length === 1 && mostVoted[0] === chameleon;
}
