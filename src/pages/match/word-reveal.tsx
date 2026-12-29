import { useState } from "react";
import { Header } from "@/components/header";
import { Layout } from "@/components/layout";
import { CardBack } from "@/components/match/card-back";
import { CardWord } from "@/components/match/card-word";
import { PlayersPanel } from "@/components/players-panel";
import { Button } from "@/components/ui/button";
import { FlipCardButton } from "@/components/ui/flip-card";
import { useDesktop } from "@/hooks/use-desktop";
import { useHold } from "@/hooks/use-hold";
import { useOnLeave } from "@/hooks/use-on-leave";
import { getWord, type Match } from "@/lib/game";
import { cn } from "@/lib/utils";
import { useGameStore } from "@/stores/game-store";
import { useUiStore } from "@/stores/ui-store";

type Step = "waiting" | "reading" | "done";

export function WordReveal({ match }: { match: Match }) {
	const { players, turn, config } = match;
	const goToNextPlayer = useGameStore((state) => state.goToNextPlayer);
	const openDialog = useUiStore((state) => state.openDialog);
	const isDesktop = useDesktop();
	const [step, setStep] = useState<Step>("waiting");
	const { isHolding, holdProps } = useHold();
	useOnLeave(hideWord, step === "reading");

	const isVisible = step === "reading" || isHolding;
	const isDone = step === "done";
	const press = isDesktop ? "Clique" : "Toque";

	function hideWord() {
		setStep((current) => (current === "reading" ? "done" : current));
	}

	function getEyebrow() {
		if (isVisible) {
			return "Só para você";
		}
		if (isDone) {
			return "Palavra guardada";
		}
		return isDesktop ? "Chame" : "Passe para";
	}

	function getNextLabel() {
		if (turn < players.length - 1) {
			return isDesktop ? "Próxima pessoa" : "Passar o celular";
		}
		return config.hasHost && !isDesktop
			? `Devolver para ${config.hostName}`
			: "Começar a rodada";
	}

	return (
		<Layout
			header={
				<Header
					text={`${turn + 1} de ${players.length}`}
					onOpenMenu={() => {
						hideWord();
						openDialog("menu");
					}}
				/>
			}
			eyebrow={getEyebrow()}
			title={players[turn]}
			panel={
				<PlayersPanel title="Quem já viu" names={players} current={turn} />
			}
			footer={
				<>
					{/* takes its place from the start, so the card doesn't jump */}
					<Button
						className={cn(!isDone && "invisible")}
						disabled={isHolding}
						onClick={goToNextPlayer}
					>
						{getNextLabel()}
					</Button>
				</>
			}
		>
			<FlipCardButton
				data-testid="word-card"
				flip={step === "reading"}
				side={isVisible ? "front" : "back"}
				{...(isDone
					? holdProps
					: { onClick: () => setStep(isVisible ? "done" : "reading") })}
			>
				{isVisible ? (
					<CardWord
						word={getWord(match, turn)}
						hint={isHolding ? "Solte para esconder" : `${press} para esconder`}
					/>
				) : (
					<CardBack
						text={
							isDone ? "Segure para rever" : `${press} para ver sua palavra`
						}
					/>
				)}
			</FlipCardButton>
		</Layout>
	);
}
