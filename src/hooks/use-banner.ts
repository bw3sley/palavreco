import { useRegisterSW } from "virtual:pwa-register/react";
import { useInstallPrompt } from "@/hooks/use-install-prompt";

export interface BannerContent {
	text: string;
	action: string;
	onAction: () => void;
}

/**
 * A new version comes first; otherwise, the invitation to install.
 * Must live in `App`: the browser offers the installation only once.
 */
export function useBanner(): BannerContent | null {
	const {
		needRefresh: [hasUpdate],
		updateServiceWorker,
	} = useRegisterSW();
	const install = useInstallPrompt();

	if (hasUpdate) {
		return {
			text: "Tem versão nova",
			action: "Atualizar",
			onAction: () => void updateServiceWorker(true),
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
