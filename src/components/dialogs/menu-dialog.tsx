import { ThemePicker } from "@/components/theme-picker";
import { Button } from "@/components/ui/button";
import { DialogTitle } from "@/components/ui/dialog";
import { useGameStore } from "@/stores/game-store";
import { useUiStore } from "@/stores/ui-store";

export function MenuDialog() {
	const hasNotes = useGameStore((state) => state.match?.config.notes);
	const { openDialog, closeDialog } = useUiStore();

	return (
		<>
			<DialogTitle>Partida</DialogTitle>
			{hasNotes && (
				<Button variant="outline" onClick={() => openDialog("answers")}>
					Ver respostas
				</Button>
			)}
			<Button variant="outline" onClick={() => openDialog("restart")}>
				Recomeçar com outras palavras
			</Button>
			<Button variant="outline" onClick={() => openDialog("help")}>
				Como jogar
			</Button>
			<Button variant="destructive" onClick={() => openDialog("end-match")}>
				Encerrar partida
			</Button>
			<h3 className="pt-2 font-display text-xl font-extrabold">Tema</h3>
			<ThemePicker />
			<Button onClick={closeDialog}>Voltar ao jogo</Button>
		</>
	);
}
