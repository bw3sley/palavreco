import { useState } from "react";
import { Header } from "@/components/header";
import { Layout } from "@/components/layout";
import { Mascot } from "@/components/mascot";
import { MascotPanel } from "@/components/mascot-panel";
import { CandidateGrid } from "@/components/match/candidate-grid";
import { Countdown } from "@/components/match/countdown";
import { Button } from "@/components/ui/button";
import { useDesktop } from "@/hooks/use-desktop";
import { getCandidates, type Match } from "@/lib/game";
import { useGameStore } from "@/stores/game-store";
import { useUiStore } from "@/stores/ui-store";

type Step = "ready" | "countdown" | "marking";

/** Everybody points at the same time and someone marks who got the most votes. */
export function OpenVoting({ match }: { match: Match }) {
	const finishVoting = useGameStore((state) => state.finishVoting);
	const openDialog = useUiStore((state) => state.openDialog);
	const isDesktop = useDesktop();
	const [step, setStep] = useState<Step>("ready");
	const [marked, setMarked] = useState<string[]>([]);

	if (step === "countdown") {
		return <Countdown onFinish={() => setStep("marking")} />;
	}

	const header = (
		<Header
			text={match.tied ? "Desempate" : "Votação"}
			onOpenMenu={() => openDialog("menu")}
		/>
	);

	if (step === "ready") {
		return (
			<Layout
				header={header}
				eyebrow={isDesktop ? "Todos na roda" : "Celular no meio da roda"}
				title="Vamos apontar?"
				panel={<MascotPanel pose="suspicious" />}
				footer={
					<Button onClick={() => setStep("countdown")}>Contar 3, 2, 1</Button>
				}
			>
				{!isDesktop && <Mascot pose="suspicious" />}
			</Layout>
		);
	}

	return (
		<Layout
			header={header}
			eyebrow="Apontem!"
			title="Quem teve mais&nbsp;votos?"
			panel={<MascotPanel pose="thinking" />}
			footer={
				<Button
					disabled={!marked.length}
					onClick={() => finishVoting(marked.map(Number))}
				>
					{marked.length === 0 && "Marque quem teve mais votos"}
					{marked.length === 1 && "Ver resultado"}
					{marked.length > 1 && "Confirmar empate"}
				</Button>
			}
		>
			<p className="text-muted-foreground">
				Empate? Marque só quem ficou em primeiro.
			</p>
			<CandidateGrid
				type="multiple"
				aria-label="Quem teve mais votos"
				players={match.players}
				candidates={getCandidates(match)}
				value={marked}
				onValueChange={setMarked}
			/>
		</Layout>
	);
}
