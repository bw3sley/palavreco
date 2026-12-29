import { useEffect, useRef } from "react";
import { useMedia } from "react-use";
import { POSES, type Pose, type PoseId } from "@/constants/poses";
import type { SkinColors } from "@/constants/skins";
import { useDarkMode } from "@/hooks/use-dark-mode";
import { createMascot } from "@/lib/mascot-drawing";
import {
	animatePose,
	initialPose,
	reactionDuration,
} from "@/lib/mascot-motion";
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
	const current = useRef<Pose>(initialPose(pose));
	const reducedMotion = useMedia("(prefers-reduced-motion: reduce)");
	const palette = getMascotColors(skin, isDark, surface).join();

	useEffect(() => {
		const skinColors = palette.split(",") as SkinColors;
		const root = svg.current;
		if (!root) {
			return;
		}
		const paint = createMascot(root, skinColors);
		if (reducedMotion) {
			current.current = POSES[pose];
			paint(POSES[pose]);
			return;
		}

		const from = current.current;
		const start = performance.now();
		let lastPaint = -Infinity;
		let frame = 0;
		const step = (ms: number) => {
			const elapsed = Math.max(0, ms - start);
			const finished = elapsed >= reactionDuration(pose);
			if (!finished) {
				frame = requestAnimationFrame(step);
			}
			if (!finished && ms - lastPaint < FRAME_MS - 2) {
				return;
			}
			lastPaint = ms;
			current.current = animatePose(from, pose, elapsed);
			paint(current.current);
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
			className={cn(
				"pointer-events-none aspect-square w-full",
				SURFACE_STYLES[surface],
				className,
			)}
		/>
	);
}
