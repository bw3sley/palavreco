import { useEvent } from "react-use";

/** Calls `onLeave` when the person switches apps, locks the screen or leaves the window. */
export function useOnLeave(onLeave: () => void, enabled: boolean) {
	const handler = enabled ? onLeave : null;
	useEvent("blur", handler);
	useEvent("visibilitychange", handler, document);
}
