import { Layout } from "@/components/layout";
import { Mascot } from "@/components/mascot";
import { MascotPanel } from "@/components/mascot-panel";
import { ResultWords } from "@/components/match/result-words";
import { VoteTally } from "@/components/match/vote-tally";
import { Button } from "@/components/ui/button";
import { useDesktop } from "@/hooks/use-desktop";
import { isChameleonCaught, type Match } from "@/lib/game";
import { joinNames } from "@/lib/text";
import { useUiStore } from "@/stores/ui-store";

export function Result({ match }: { match: Match }) {
	const { players, mostVoted, chameleon, config } = match;
	const { startNewMatch, endMatch } = useUiStore();
	const isDesktop = useDesktop();
	const isCaught = isChameleonCaught(match);
	const pose = isCaught ? "caught" : "winner";

	function getExplanation() {
		if (isCaught) {
			return "Foi o mais votado.";
		}
		const names = joinNames(mostVoted.map((player) => players[player]));
		return mostVoted.length > 1
			? `Empatou duas vezes entre ${names}.`
			: `Vocês votaram em ${names}.`;
	}

	return (
		<Layout
			panel={<MascotPanel pose={pose} />}
			footer={
				<>
					<Button onClick={startNewMatch}>Jogar de novo</Button>
					<Button variant="outline" onClick={endMatch}>
						Voltar ao início
					</Button>
				</>
			}
		>
			<div className="flex flex-col gap-4 pt-4">
				{!isDesktop && (
					<Mascot
						pose={pose}

						className={
							config.secretVoting
								? "max-w-[min(160px,24dvh)] short:max-w-[min(160px,24dvh)]"
								: "short:max-w-[34dvh]"
						}
					/>
				)}
				<div className="flex animate-rise flex-col gap-1">
					<p className="font-display text-xl font-extrabold text-primary-text">
						{isCaught ? "Pegaram o camaleão!" : "O camaleão escapou!"}
					</p>
					<h1 className="font-display text-3xl font-extrabold">
						{players[chameleon]}
					</h1>
					<span className="text-muted-foreground">{getExplanation()}</span>
				</div>
				<ResultWords match={match} />
				{config.secretVoting && <VoteTally match={match} />}
			</div>
		</Layout>
	);
}
