import type { Match } from "@/lib/game";
import { cn } from "@/lib/utils";

export function ResultWords({ match }: { match: Match }) {
	const words = [
		{
			label: "Camaleão tinha",
			word: match.chameleonWord,
			box: "bg-primary-soft",
			text: "text-primary-text",
		},
		{
			label: "Grupo tinha",
			word: match.groupWord,
			box: "bg-secondary",
			text: "text-muted-foreground",
		},
	];

	return (
		<div className="flex animate-rise gap-2 [animation-delay:120ms]">
			{words.map(({ label, word, box, text }) => (
				<div
					key={label}
					className={cn(
						"flex min-w-0 flex-1 flex-col gap-1 rounded-2xl p-4",
						box,
					)}
				>
					<span className={cn("text-sm font-medium", text)}>{label}</span>
					<span className="font-display text-xl font-extrabold">{word}</span>
				</div>
			))}
		</div>
	);
}
