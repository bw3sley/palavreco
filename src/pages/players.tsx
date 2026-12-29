import { Header } from "@/components/header";
import { Layout } from "@/components/layout";
import { MascotPanel } from "@/components/mascot-panel";
import { PlayerForm } from "@/components/player-form";
import { PlayerList } from "@/components/player-list";
import { Button } from "@/components/ui/button";
import { MAX_PLAYERS, MIN_PLAYERS } from "@/lib/game";
import { useGameStore } from "@/stores/game-store";
import { useUiStore } from "@/stores/ui-store";

function formatCount(count: number) {
	if (count === 0) {
		return "";
	}
	if (count === MAX_PLAYERS) {
		return `${MAX_PLAYERS} pessoas, o máximo`;
	}
	return count === 1 ? "1 pessoa" : `${count} pessoas`;
}

export function PlayersPage() {
	const { players, removePlayer } = useGameStore();
	const goTo = useUiStore((state) => state.goTo);
	const missing = MIN_PLAYERS - players.length;

	return (
		<Layout
			header={
				<Header
					text={formatCount(players.length)}
					onBack={() => goTo("home")}
				/>
			}
			title="Quem vai jogar?"
			panel={<MascotPanel pose="attentive" />}
			footer={
				<>
					<Button disabled={missing > 0} onClick={() => goTo("config")}>
						{missing > 1 && `Faltam ${missing} pessoas`}
						{missing === 1 && "Falta 1 pessoa"}
						{missing <= 0 && "Continuar"}
					</Button>
				</>
			}
		>
			{players.length ? (
				<PlayerList players={players} onRemove={removePlayer} />
			) : (
				<p className="text-muted-foreground">
					De 3 a 12 pessoas. Coloque na ordem em que vocês estão sentados.
				</p>
			)}
			{players.length < MAX_PLAYERS && <PlayerForm />}
		</Layout>
	);
}
