import { Button } from "@/components/ui/button";
import { DialogTitle } from "@/components/ui/dialog";
import { getQuestionTips } from "@/lib/question-tips";
import { useGameStore } from "@/stores/game-store";
import { useUiStore } from "@/stores/ui-store";

export function TipsDialog() {
	const match = useGameStore((state) => state.match);
	const closeDialog = useUiStore((state) => state.closeDialog);
	if (!match) {
		return null;
	}

	const tips = getQuestionTips(match.groupWord, match.chameleonWord);
	return (
		<>
			<DialogTitle>Dicas de perguntas</DialogTitle>
			<p>Escolha uma e faça a mesma pergunta para todos na rodada.</p>
			<ol className="flex list-decimal flex-col gap-3 pl-6 font-bold marker:text-primary-text">
				{tips.map((tip) => (
					<li key={tip}>{tip}</li>
				))}
			</ol>
			<Button onClick={closeDialog}>Voltar ao jogo</Button>
		</>
	);
}
