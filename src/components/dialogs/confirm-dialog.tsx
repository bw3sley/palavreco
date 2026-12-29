import { Button } from "@/components/ui/button";
import { DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useUiStore } from "@/stores/ui-store";

interface ConfirmDialogProps {
	title: string;
	description: string;
	action: string;
	onConfirm: () => void;
}

/** For actions that lose the current match. */
export function ConfirmDialog({
	title,
	description,
	action,
	onConfirm,
}: ConfirmDialogProps) {
	const closeDialog = useUiStore((state) => state.closeDialog);

	return (
		<>
			<DialogTitle>{title}</DialogTitle>
			<DialogDescription>{description}</DialogDescription>
			<Button variant="destructive" onClick={onConfirm}>
				{action}
			</Button>
			<Button onClick={closeDialog}>Continuar jogando</Button>
		</>
	);
}
