import { type KeyboardEvent, type MouseEvent, useState } from "react";
import { useEvent } from "react-use";
import { useOnLeave } from "@/hooks/use-on-leave";

/**
 * Shows something only while the button is held: finger, mouse, space or Enter.
 * `useLongPress` from react-use doesn't fit: it waits before firing and doesn't tell the release.
 */
export function useHold() {
	const [isHolding, setIsHolding] = useState(false);
	const release = () => setIsHolding(false);
	const releaseIfHolding = isHolding ? release : null;
	useEvent("pointerup", releaseIfHolding);
	useEvent("pointercancel", releaseIfHolding);
	useEvent("keyup", releaseIfHolding);
	useOnLeave(release, isHolding);

	return {
		isHolding,
		holdProps: {
			"data-hold": isHolding ? "on" : "off",
			"aria-pressed": isHolding,
			onPointerDown: () => setIsHolding(true),
			onKeyDown: (event: KeyboardEvent) => {
				if (event.key !== " " && event.key !== "Enter") {
					return;
				}
				event.preventDefault();
				setIsHolding(true);
			},
			onContextMenu: (event: MouseEvent) => event.preventDefault(),
			// screen readers click without holding: one press shows, another hides
			onClick: (event: MouseEvent) => {
				if (event.detail === 0) {
					setIsHolding((holding) => !holding);
				}
			},
		},
	};
}
