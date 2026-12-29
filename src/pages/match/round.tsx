import { Header } from "@/components/header";
import { Layout } from "@/components/layout";
import { Mascot } from "@/components/mascot";
import { AnswerField } from "@/components/match/answer-field";
import { CardWord } from "@/components/match/card-word";
import { RoundPrompt } from "@/components/match/round-prompt";
import { SecretCard } from "@/components/match/secret-card";
import { PlayersPanel } from "@/components/players-panel";
import { Button } from "@/components/ui/button";
import { FlipCard } from "@/components/ui/flip-card";
import { useHold } from "@/hooks/use-hold";
import { getRoundOrder, getWord, type Match } from "@/lib/game";
import { useGameStore } from "@/stores/game-store";
import { useUiStore } from "@/stores/ui-store";

export function Round({ match }: { match: Match }) {
	const { players, config, round, turn, tied } = match;
	const goToNextPlayer = useGameStore((state) => state.goToNextPlayer);
	const openDialog = useUiStore((state) => state.openDialog);
	const wordHold = useHold();
	const hostHold = useHold();
	const order = getRoundOrder(match);
	const player = order[turn];

	function getNextLabel() {
		if (turn < players.length - 1) {
			return "Próxima pessoa";
		}
		return tied ? "Ir para a votação" : "Terminar a rodada";
	}

	function renderBody() {
		if (wordHold.isHolding) {
			return (
				<FlipCard size="fill">
					<CardWord word={getWord(match, player)} hint="Solte para esconder" />
				</FlipCard>
			);
		}
		if (hostHold.isHolding) {
			return <SecretCard match={match} />;
		}
		return (
			<>
				<RoundPrompt match={match} />
				{config.notes ? (
					<AnswerField match={match} player={player} />
				) : (
					<Mascot pose="attentive" />
				)}
			</>
		);
	}

	return (
		<Layout
			header={
				<Header
					text={`Rodada ${round} · ${turn + 1} de ${players.length}`}
					onOpenMenu={() => openDialog("menu")}
				/>
			}
			eyebrow="Vez de"
			title={players[player]}
			panel={
				<PlayersPanel
					title={`Rodada ${round}`}
					names={order.map((i) => players[i])}
					current={turn}
				/>
			}
			footer={
				<>
					{config.hasHost && (
						<Button variant="outline" {...hostHold.holdProps}>
							Mestre: segure para ver o camaleão
						</Button>
					)}
					<Button variant="outline" {...wordHold.holdProps}>
						Segure para rever a palavra
					</Button>
					<Button
						disabled={wordHold.isHolding || hostHold.isHolding}
						onClick={goToNextPlayer}
					>
						{getNextLabel()}
					</Button>
				</>
			}
		>
			{renderBody()}
		</Layout>
	);
}
