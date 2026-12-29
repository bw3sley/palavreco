import { cn } from "@/lib/utils";

const MAX_LARGE_LENGTH = 11;

export function CardWord({ word, hint }: { word: string; hint: string }) {
	return (
		<>
			<span className="text-muted-foreground">Sua palavra</span>
			<strong
				data-testid="secret-word"
				className={cn(
					"max-w-full font-display text-3xl font-extrabold",
					word.length > MAX_LARGE_LENGTH && "text-2xl",
				)}
			>
				{word}
			</strong>
			<span className="text-lg font-bold">{hint}</span>
		</>
	);
}
