import { Answers } from "@/components/match/answers";
import { Button } from "@/components/ui/button";
import { DialogTitle } from "@/components/ui/dialog";
import { useGameStore } from "@/stores/game-store";
import { useUiStore } from "@/stores/ui-store";

export function AnswersDialog() {
	const match = useGameStore((state) => state.match);
	const closeDialog = useUiStore((state) => state.closeDialog);

	return (
		<>
			<DialogTitle>Respostas</DialogTitle>
			{match && <Answers match={match} />}
			<Button onClick={closeDialog}>Voltar ao jogo</Button>
		</>
	);
}
