import { Header } from "@/components/header";
import { Layout } from "@/components/layout";
import { Mascot } from "@/components/mascot";
import { MascotPanel } from "@/components/mascot-panel";
import { Answers } from "@/components/match/answers";
import { Button } from "@/components/ui/button";
import { useDesktop } from "@/hooks/use-desktop";
import type { Match } from "@/lib/game";
import { useGameStore } from "@/stores/game-store";
import { useUiStore } from "@/stores/ui-store";

export function RoundEnd({ match }: { match: Match }) {
	const { hasHost, hostName, notes } = match.config;
	const { playAnotherRound, startVoting } = useGameStore();
	const openDialog = useUiStore((state) => state.openDialog);
	const isDesktop = useDesktop();

	return (
		<Layout
			header={
				<Header
					text={`Fim da rodada ${match.round}`}
					onOpenMenu={() => openDialog("menu")}
				/>
			}
			eyebrow={hasHost ? `${hostName} decide` : "Todos já falaram"}
			title={hasHost ? "E agora?" : "Já desconfiam de alguém?"}
			panel={<MascotPanel pose="thinking" />}
			footer={
				<>
					<Button variant="outline" onClick={playAnotherRound}>
						Mais uma rodada
					</Button>
					<Button onClick={startVoting}>Votar agora</Button>
				</>
			}
		>
			{notes && <Answers match={match} />}
			{!notes && !isDesktop && <Mascot pose="thinking" />}
		</Layout>
	);
}
