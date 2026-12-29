import { Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getQuestion, type Match } from "@/lib/game";
import { useUiStore } from "@/stores/ui-store";

function getPrompt(match: Match) {
	const { questions, hasHost, hostName } = match.config;
	if (!questions) {
		return {
			label: "Fale em voz alta",
			text: "Diga algo ligado à sua palavra, sem entregar demais.",
		};
	}
	if (hasHost) {
		return {
			label: `${hostName} pergunta`,
			text: "Faça a mesma pergunta para todos nesta rodada.",
		};
	}
	return {
		label: "Todos respondem à mesma pergunta",
		text: getQuestion(match),
	};
}

export function RoundPrompt({ match }: { match: Match }) {
	const { label, text } = getPrompt(match);
	const openDialog = useUiStore((state) => state.openDialog);

	return (
		<div className="flex flex-col gap-1 rounded-3xl bg-primary-soft p-6 short:p-4">
			<div className="flex items-center justify-between gap-2">
				<span className="text-sm font-medium text-primary-text">{label}</span>
				{match.config.hasHost && match.config.questions && (
					<Button
						variant="link"
						size="sm"
						className="-my-2"
						onClick={() => openDialog("tips")}
					>
						<Lightbulb size={18} aria-hidden />
						Dicas
					</Button>
				)}
			</div>
			<p className="font-display text-xl font-extrabold">{text}</p>
		</div>
	);
}
