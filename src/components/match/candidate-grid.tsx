import {
	ToggleGroup,
	ToggleGroupIndicator,
	ToggleGroupItem,
	type ToggleGroupProps,
} from "@/components/ui/toggle-group";

type CandidateGridProps = ToggleGroupProps & {
	players: string[];
	candidates: number[];
};

/** Values are the players' indexes, as text. */
export function CandidateGrid({
	players,
	candidates,
	...props
}: CandidateGridProps) {
	return (
		<ToggleGroup data-testid="candidates" className="grid-cols-2" {...props}>
			{candidates.map((player) => (
				<ToggleGroupItem key={player} value={String(player)}>
					<ToggleGroupIndicator />
					{/* Keep room for the check and its gap even before selection. */}
					<span className="max-w-[calc(100%-1.75rem)] min-w-0">
						{players[player]}
					</span>
				</ToggleGroupItem>
			))}
		</ToggleGroup>
	);
}
