import { OpenVoting } from "@/pages/match/open-voting";
import { Result } from "@/pages/match/result";
import { Round } from "@/pages/match/round";
import { RoundEnd } from "@/pages/match/round-end";
import { SecretVoting } from "@/pages/match/secret-voting";
import { Tie } from "@/pages/match/tie";
import { WordReveal } from "@/pages/match/word-reveal";
import { useGameStore } from "@/stores/game-store";
import { useUiStore } from "@/stores/ui-store";

export function MatchPage() {
	const match = useGameStore((state) => state.match);
	const matchKey = useUiStore((state) => state.matchKey);
	if (!match) {
		return null;
	}

	// resets the page for each person: nothing is left for the next one to see
	const key = `${matchKey}-${match.phase}-${match.round}-${match.turn}`;

	switch (match.phase) {
		case "word":
			return <WordReveal key={key} match={match} />;
		case "round":
			return <Round key={key} match={match} />;
		case "round-end":
			return <RoundEnd key={key} match={match} />;
		case "voting":
			return match.config.secretVoting ? (
				<SecretVoting key={key} match={match} />
			) : (
				<OpenVoting key={key} match={match} />
			);
		case "tie":
			return <Tie key={key} match={match} />;
		case "result":
			return <Result key={key} match={match} />;
	}
}
