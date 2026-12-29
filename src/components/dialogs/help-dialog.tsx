import { HowToPlay } from "@/components/how-to-play";
import { Button } from "@/components/ui/button";
import { DialogTitle } from "@/components/ui/dialog";
import { useUiStore } from "@/stores/ui-store";

export function HelpDialog() {
	const closeDialog = useUiStore((state) => state.closeDialog);

	return (
		<>
			<DialogTitle>Como jogar</DialogTitle>
			<HowToPlay />
			<Button onClick={closeDialog}>Voltar ao jogo</Button>
		</>
	);
}
