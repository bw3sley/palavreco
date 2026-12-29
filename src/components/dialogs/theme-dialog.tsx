import { ThemePicker } from "@/components/theme-picker";
import { Button } from "@/components/ui/button";
import { DialogTitle } from "@/components/ui/dialog";
import { useUiStore } from "@/stores/ui-store";

export function ThemeDialog() {
	const closeDialog = useUiStore((state) => state.closeDialog);

	return (
		<>
			<DialogTitle>Tema</DialogTitle>
			<ThemePicker />
			<Button onClick={closeDialog}>Pronto</Button>
		</>
	);
}
