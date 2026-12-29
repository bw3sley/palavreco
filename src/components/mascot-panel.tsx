import { Mascot } from "@/components/mascot";
import type { PoseId } from "@/constants/poses";

/** x, y, radius */
const SPOTS = [
	[59, 90, 44],
	[150, 40, 18],
	[430, 30, 16],
	[520, 70, 56],
	[548, 190, 20],
	[30, 210, 20],
	[40, 700, 30],
	[110, 820, 54],
	[220, 868, 20],
	[430, 850, 26],
	[530, 760, 60],
	[552, 620, 18],
];

export function MascotPanel({ pose }: { pose: PoseId }) {
	return (
		<>
			<svg
				aria-hidden="true"
				className="absolute inset-0 size-full fill-primary-edge dark:fill-background"
				viewBox="0 0 576 900"
				preserveAspectRatio="xMidYMid slice"
			>
				{SPOTS.map(([x, y, radius]) => (
					<circle key={`${x}-${y}`} cx={x} cy={y} r={radius} />
				))}
			</svg>
			<Mascot pose={pose} surface="panel" />
		</>
	);
}
