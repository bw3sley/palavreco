import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

interface SwitchFieldProps {
	title: string;
	description: string;
	checked: boolean;
	onCheckedChange: (checked: boolean) => void;
}

/** The whole row is the click target. */
export function SwitchField({
	title,
	description,
	checked,
	onCheckedChange,
}: SwitchFieldProps) {
	return (
		<Label className="flex cursor-pointer items-center justify-between gap-4 text-base font-normal">
			<span className="flex flex-col gap-1">
				<span className="text-lg font-bold">{title}</span>
				<span className="text-muted-foreground">{description}</span>
			</span>
			<Switch checked={checked} onCheckedChange={onCheckedChange} />
		</Label>
	);
}
