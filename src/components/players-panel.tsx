import { Check } from "lucide-react";

interface PlayersPanelProps {
	title: string;
	names: string[];
	current: number;
}

/** Whose turn it is. Only shows what everybody can know. */
export function PlayersPanel({ title, names, current }: PlayersPanelProps) {
	return (
		<div className="flex max-h-full max-w-full min-w-0 flex-col gap-4 overflow-auto">
			<h2 className="font-display text-2xl font-extrabold">{title}</h2>
			<ol className="w-[min(384px,32vw)]">
				{names.map((name, i) => (
					<li
						key={name}
						aria-current={i === current ? "step" : undefined}
						className="flex min-h-[min(56px,6.4dvh)] items-center gap-3 rounded-2xl px-5 text-lg font-bold aria-[current=step]:bg-background aria-[current=step]:text-foreground"
					>
						<span className="grid w-6 shrink-0 place-items-center">
							{i < current ? <Check className="size-5" /> : i + 1}
						</span>
						<span className="min-w-0 py-1">{name}</span>
					</li>
				))}
			</ol>
		</div>
	);
}
