import { useState } from "react";
import { useEvent } from "react-use";

type InstallPromptEvent = Event & { prompt: () => Promise<unknown> };

/** Asks to install the app, or `null` when the browser doesn't offer it. */
export function useInstallPrompt() {
	const [installEvent, setInstallEvent] = useState<InstallPromptEvent | null>(
		null,
	);

	useEvent("beforeinstallprompt", (event: InstallPromptEvent) => {
		event.preventDefault();
		setInstallEvent(event);
	});

	if (!installEvent) {
		return null;
	}
	return () => {
		void installEvent.prompt();
		setInstallEvent(null);
	};
}
