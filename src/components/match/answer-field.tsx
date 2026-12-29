import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { answerKey, type Match } from "@/lib/game";
import { useGameStore } from "@/stores/game-store";

interface AnswerFieldProps {
	match: Match;
	player: number;
}

export function AnswerField({ match, player }: AnswerFieldProps) {
	const setAnswer = useGameStore((state) => state.setAnswer);

	return (
		<div className="flex flex-col gap-2">
			<Label htmlFor="answer">O que {match.players[player]} respondeu</Label>
			<Textarea
				id="answer"
				rows={3}
				maxLength={200}
				value={match.answers[answerKey(match.round, player)] ?? ""}
				onChange={(event) => setAnswer(player, event.target.value)}
			/>
		</div>
	);
}
