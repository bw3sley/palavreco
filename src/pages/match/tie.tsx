import { Header } from "@/components/header";
import { Layout } from "@/components/layout";
import { Mascot } from "@/components/mascot";
import { MascotPanel } from "@/components/mascot-panel";
import { Button } from "@/components/ui/button";
import { useDesktop } from "@/hooks/use-desktop";
import type { Match } from "@/lib/game";
import { joinNames } from "@/lib/text";
import { useGameStore } from "@/stores/game-store";
import { useUiStore } from "@/stores/ui-store";

export function Tie({ match }: { match: Match }) {
	const playAnotherRound = useGameStore((state) => state.playAnotherRound);
	const openDialog = useUiStore((state) => state.openDialog);
	const isDesktop = useDesktop();

	return (
		<Layout
			header={<Header text="Empate" onOpenMenu={() => openDialog("menu")} />}
			eyebrow="Deu empate entre"
			title={joinNames(match.mostVoted.map((player) => match.players[player]))}
			panel={<MascotPanel pose="thinking" />}
			footer={
				<>
					<Button onClick={playAnotherRound}>
						Jogar a rodada de desempate
					</Button>
				</>
			}
		>
			<p className="text-muted-foreground">
				Depois de mais uma rodada, todos votam só em quem empatou. Se empatar de
				novo, o camaleão vence.
			</p>

			{!isDesktop && <Mascot pose="thinking" />}
		</Layout>
	);
}
