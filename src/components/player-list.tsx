import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PlayerListProps {
	players: string[];
	onRemove: (name: string) => void;
}

export function PlayerList({ players, onRemove }: PlayerListProps) {
	return (
		<ol>
			{players.map((name, i) => (
				<li
					key={name}
					className="flex min-h-12 items-center border-b border-border"
				>
					<span className="w-9 shrink-0 text-sm font-medium text-muted-foreground">
						{i + 1}
					</span>
					<span className="min-w-0 flex-1 py-1 text-lg font-bold">{name}</span>
					<Button
						variant="ghost"
						size="icon"
						className="-mr-3"
						aria-label={`Tirar ${name}`}
						onClick={() => onRemove(name)}
					>
						<X className="size-5" />
					</Button>
				</li>
			))}
		</ol>
	);
}
