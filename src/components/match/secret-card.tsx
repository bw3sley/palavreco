import { FlipCard } from "@/components/ui/flip-card";
import type { Match } from "@/lib/game";

export function SecretCard({ match }: { match: Match }) {
	const facts = [
		{ label: "O camaleão é", value: match.players[match.chameleon] },
		{ label: "Ele tem", value: match.chameleonWord },
		{ label: "O grupo tem", value: match.groupWord },
	];

	return (
		<FlipCard size="fill">
			<dl className="flex w-full flex-1 flex-col justify-center gap-6 text-left">
				{facts.map(({ label, value }) => (
					<div key={label} className="group">
						<dt className="text-muted-foreground">{label}</dt>
						<dd className="font-display text-xl font-extrabold group-first:text-3xl">
							{value}
						</dd>
					</div>
				))}
			</dl>
		</FlipCard>
	);
}
