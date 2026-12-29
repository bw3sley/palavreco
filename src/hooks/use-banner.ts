import { useRegisterSW } from "virtual:pwa-register/react";
import { useInstallPrompt } from "@/hooks/use-install-prompt";
import { useSaveFailed } from "@/stores/safe-storage";

export interface BannerContent {
	text: string;
	action: string;
	onAction: () => void;
}

/**
 * A new version comes first, then a failed save, then the invitation to install.
 * Must live in `App`: the browser offers the installation only once.
 */
export function useBanner(): BannerContent | null {
	const {
		needRefresh: [hasUpdate],
		updateServiceWorker,
	} = useRegisterSW();
	const install = useInstallPrompt();
	const saveFailed = useSaveFailed();

	if (hasUpdate) {
		return {
			text: "Tem versão nova",
			action: "Atualizar",
			onAction: () => void updateServiceWorker(true),
		};
	}
	if (saveFailed) {
		return {
			text: "Não deu para salvar a partida neste navegador",
			action: "Entendi",
			onAction: () => useSaveFailed.setState(false, true),
		};
	}
	if (install) {
		return {
			text: "Jogue sem internet",
			action: "Instalar",
			onAction: install,
		};
	}
	return null;
}
