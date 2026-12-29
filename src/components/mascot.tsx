import { useEffect, useRef } from "react";
import { useMedia } from "react-use";
import { POSES, type Pose, type PoseId } from "@/constants/poses";
import type { SkinColors } from "@/constants/skins";
import { useDarkMode } from "@/hooks/use-dark-mode";
import { drawMascot, mixPoses } from "@/lib/mascot-drawing";
import { animatePose } from "@/lib/mascot-motion";
import { getMascotColors, type MascotSurface } from "@/lib/skin";
import { cn } from "@/lib/utils";
import { useGameStore } from "@/stores/game-store";

const FRAME_MS = 1000 / 30;

const SURFACE_STYLES: Record<MascotSurface, string> = {
	page: "m-auto max-w-[min(240px,34dvh)] desktop:max-w-52 short:max-w-[20dvh]",
	card: "max-w-[min(220px,34dvh)]",
	panel: "relative w-[74%] max-w-105",
};

interface MascotProps {
	pose: PoseId;
	surface?: MascotSurface;
	className?: string;
}

/** Always in the skin of the current match. */
export function Mascot({ pose, surface = "page", className }: MascotProps) {
	const skin = useGameStore((state) => state.skin);
	const isDark = useDarkMode();
	const svg = useRef<SVGSVGElement>(null);
	const current = useRef<Pose>(POSES.suspicious);
	const reducedMotion = useMedia("(prefers-reduced-motion: reduce)");
	const palette = getMascotColors(skin, isDark, surface).join();

	useEffect(() => {
		const skinColors = palette.split(",") as SkinColors;
		const paint = (next: Pose) => {
			if (svg.current) {
				svg.current.innerHTML = drawMascot(next, skinColors);
			}
		};
		if (reducedMotion) {
			current.current = POSES[pose];
			paint(POSES[pose]);
			return;
		}

		const from = current.current;
		const start = performance.now();
		// fading into the background is slower and linear
		const duration = pose === "hidden" ? 900 : 420;
		let lastPaint = -Infinity;
		let frame = 0;
		const step = (ms: number) => {
			frame = requestAnimationFrame(step);
			if (ms - lastPaint < FRAME_MS - 2) {
				return;
			}
			lastPaint = ms;
			const t = Math.min(1, Math.max(0, ms - start) / duration);
			const eased = pose === "hidden" ? t : 1 - (1 - t) ** 3;
			current.current = mixPoses(from, POSES[pose], eased);
			paint(animatePose(current.current, pose, ms));
		};
		step(start);
		return () => cancelAnimationFrame(frame);
	}, [pose, palette, reducedMotion]);

	return (
		<svg
			ref={svg}
			viewBox="0 0 240 240"
			fill="none"
			aria-hidden="true"
			// redrawn on every frame: a click that started on it would be lost
			className={cn(
				"pointer-events-none aspect-square w-full",
				SURFACE_STYLES[surface],
				className,
			)}
		/>
	);
}
