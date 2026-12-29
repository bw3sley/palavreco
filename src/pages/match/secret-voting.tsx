import { useState } from "react";
import { Header } from "@/components/header";
import { Layout } from "@/components/layout";
import { Mascot } from "@/components/mascot";
import { CandidateGrid } from "@/components/match/candidate-grid";
import { CardBack } from "@/components/match/card-back";
import { PlayersPanel } from "@/components/players-panel";
import { Button } from "@/components/ui/button";
import { FlipCardButton } from "@/components/ui/flip-card";
import { useDesktop } from "@/hooks/use-desktop";
import { useOnLeave } from "@/hooks/use-on-leave";
import { getCandidates, type Match } from "@/lib/game";
import { useGameStore } from "@/stores/game-store";
import { useUiStore } from "@/stores/ui-store";

type Step = "waiting" | "choosing" | "saved";

/** The phone goes around and each person votes alone. */
export function SecretVoting({ match }: { match: Match }) {
	const { players, votes, tied } = match;
	const { castVote, finishSecretVoting } = useGameStore();
	const openDialog = useUiStore((state) => state.openDialog);
	const isDesktop = useDesktop();
	const hasEverybodyVoted = votes.length === players.length;
	const [step, setStep] = useState<Step>(
		hasEverybodyVoted ? "saved" : "waiting",
	);
	const [vote, setVote] = useState("");
	useOnLeave(() => {
		setVote("");
		setStep("waiting");
	}, step === "choosing");
	const voter = step === "saved" ? votes.length - 1 : votes.length;

	const frame = {
		header: (
			<Header
				text={`${tied ? "Desempate · voto" : "Voto"} ${voter + 1} de ${players.length}`}
				onOpenMenu={() => openDialog("menu")}
			/>
		),
		panel: (
			<PlayersPanel
				title="Quem já votou"
				names={players}
				current={votes.length}
			/>
		),
	};

	if (step === "saved" && hasEverybodyVoted) {
		return (
			<Layout
				{...frame}
				eyebrow="Todos votaram"
				title={isDesktop ? "Chame todo mundo" : "Mostre a tela ao grupo"}
				footer={<Button onClick={finishSecretVoting}>Ver o resultado</Button>}
			>
				<Mascot pose="thinking" />
			</Layout>
		);
	}

	if (step === "saved") {
		return (
			<Layout
				{...frame}
				eyebrow="Voto guardado"
				title={players[voter]}
				footer={
					<Button
						onClick={() => {
							setVote("");
							setStep("waiting");
						}}
					>
						{isDesktop ? "Próxima pessoa" : "Passar o celular"}
					</Button>
				}
			>
				<Mascot pose="hidden" />
			</Layout>
		);
	}

	if (step === "waiting") {
		return (
			<Layout
				{...frame}
				eyebrow={isDesktop ? "Chame" : "Passe para"}
				title={players[voter]}
			>
				<FlipCardButton
					data-testid="vote-card"
					side="back"
					onClick={() => setStep("choosing")}
				>
					<CardBack text={`${isDesktop ? "Clique" : "Toque"} para votar`} />
				</FlipCardButton>
			</Layout>
		);
	}

	return (
		<Layout
			{...frame}
			eyebrow={players[voter]}
			title="Quem é o camaleão?"
			footer={
				<Button
					disabled={!vote}
					onClick={() => {
						castVote(Number(vote));
						setStep("saved");
					}}
				>
					{vote ? `Votar em ${players[Number(vote)]}` : "Escolha uma pessoa"}
				</Button>
			}
		>
			<CandidateGrid
				type="single"
				aria-label="Quem é o camaleão"
				players={players}
				candidates={getCandidates(match, voter)}
				value={vote}
				// empty when the selected name is pressed again
				onValueChange={(next) => next && setVote(next)}
			/>
		</Layout>
	);
}
