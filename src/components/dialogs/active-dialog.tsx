import { AnswersDialog } from "@/components/dialogs/answers-dialog";
import { ConfirmDialog } from "@/components/dialogs/confirm-dialog";
import { HelpDialog } from "@/components/dialogs/help-dialog";
import { MenuDialog } from "@/components/dialogs/menu-dialog";
import { ThemeDialog } from "@/components/dialogs/theme-dialog";
import { TipsDialog } from "@/components/dialogs/tips-dialog";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useUiStore } from "@/stores/ui-store";

/** One dialog at a time, over any page. */
export function ActiveDialog() {
	const { dialog, closeDialog, startNewMatch, endMatch } = useUiStore();

	return (
		<Dialog
			open={dialog !== null}
			onOpenChange={(isOpen) => !isOpen && closeDialog()}
		>
			<DialogContent>
				{dialog === "menu" && <MenuDialog />}
				{dialog === "theme" && <ThemeDialog />}
				{dialog === "help" && <HelpDialog />}
				{dialog === "answers" && <AnswersDialog />}
				{dialog === "tips" && <TipsDialog />}
				{dialog === "restart" && (
					<ConfirmDialog
						title="Recomeçar com outras palavras?"
						description="Esta partida se perde. Os nomes e as opções continuam."
						action="Recomeçar"
						onConfirm={startNewMatch}
					/>
				)}
				{dialog === "end-match" && (
					<ConfirmDialog
						title="Encerrar a partida?"
						description="Ninguém fica sabendo quem era o camaleão. Os nomes continuam salvos."
						action="Encerrar partida"
						onConfirm={endMatch}
					/>
				)}
			</DialogContent>
		</Dialog>
	);
}
