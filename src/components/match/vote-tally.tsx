import { countVotes, type Match } from "@/lib/game";

export function VoteTally({ match }: { match: Match }) {
	return (
		<ul className="animate-rise [animation-delay:240ms]">
			{countVotes(match).map(({ player, voters }) => (
				<li
					key={player}
					className="flex justify-between gap-4 border-b border-border py-2"
				>
					<span className="flex min-w-0 flex-col">
						<span className="text-lg font-bold">{match.players[player]}</span>
						<span className="text-sm font-medium text-muted-foreground">
							{voters.map((voter) => match.players[voter]).join(", ")}
						</span>
					</span>
					<span className="text-lg font-bold whitespace-nowrap">
						{voters.length} {voters.length === 1 ? "voto" : "votos"}
					</span>
				</li>
			))}
		</ul>
	);
}
