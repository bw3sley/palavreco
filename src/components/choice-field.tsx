import {
	ToggleGroup,
	ToggleGroupIndicator,
	ToggleGroupItem,
} from "@/components/ui/toggle-group";

interface ChoiceFieldProps<T extends string> {
	label: string;
	value: T;
	options: { value: T; label: string }[];
	onValueChange: (value: T) => void;
}

/** One option out of a few, always with one selected. */
export function ChoiceField<T extends string>({
	label,
	value,
	options,
	onValueChange,
}: ChoiceFieldProps<T>) {
	return (
		<div className="flex flex-col gap-2">
			<span className="font-display text-xl font-extrabold">{label}</span>
			<ToggleGroup
				type="single"
				aria-label={label}
				className="grid-flow-col"
				value={value}
				// empty when the selected option is pressed again
				onValueChange={(next) => next && onValueChange(next as T)}
			>
				{options.map((option) => (
					<ToggleGroupItem key={option.value} value={option.value}>
						<ToggleGroupIndicator />
						<span className="min-w-0">{option.label}</span>
					</ToggleGroupItem>
				))}
			</ToggleGroup>
		</div>
	);
}
