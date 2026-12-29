import type { Pose } from "@/constants/poses";
import type { SkinColors } from "@/constants/skins";

/** x, y, width and, along the body, the inner outline x, y */
type SpinePoint = number[];

const INK = "#17201B";
const EYE = "#FFFFFF";
const HEAD =
	"M112 40C120 26 138 18 160 18C188 18 204 36 214 60C221 76 226 84 224 95C222 108 206 112 188 111C164 109 144 110 126 115C104 112 98 66 112 40Z";
const CREST =
	"M122 40C116 24 104 14 91 15C82 16 82 27 87 36C76 32 66 36 66 45C66 52 70 57 74 61L112 66Z";

const BODY: SpinePoint[] = [
	[140, 74, 56, 158, 110],
	[100, 76, 62, 126, 114],
	[67, 101, 66, 101, 128],
	[52, 138, 66, 89, 149],
	[65, 175, 57, 93, 168],
	[97, 198, 45, 112, 182],
	[136, 205, 36, 136, 187],
	[176, 205, 30, 160, 187],
];
const TAIL_START = { x: 136, y: 205 };
const TAIL_STEPS = 60;
const TAIL_LENGTH = 196;

/** Where the color breaks into spots: steps ahead, side of the body, radius. */
const SPOTS = [
	[6, 0.24, 0.13],
	[8, 0.02, 0.15],
	[12, -0.24, 0.1],
	[13, 0.25, 0.075],
];

function round(value: number) {
	return +value.toFixed(1);
}

function mix(a: number, b: number, t: number) {
	return a + (b - a) * t;
}

function parseHex(color: string) {
	return [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16));
}

function mixColors(a: string, b: string, t: number) {
	const target = parseHex(b);
	const channels = parseHex(a).map((value, i) =>
		Math.round(mix(value, target[i], t))
			.toString(16)
			.padStart(2, "0"),
	);
	return `#${channels.join("")}`;
}

export function mixPoses(from: Pose, to: Pose, t: number): Pose {
	const keys = Object.keys(from) as (keyof Pose)[];
	return Object.fromEntries(
		keys.map((key) => [key, mix(from[key], to[key], t)]),
	) as unknown as Pose;
}

/** Center line: the arc of the body (Catmull-Rom) followed by the spiral tail. */
function buildSpine(tail: number) {
	const spine: SpinePoint[] = [];
	for (let i = 0; i < BODY.length - 2; i++) {
		for (let t = 0; t < 0.99; t += 0.1) {
			const a = BODY[Math.max(0, i - 1)];
			const b = BODY[i];
			const c = BODY[i + 1];
			const d = BODY[Math.min(BODY.length - 1, i + 2)];
			spine.push(
				b.map(
					(_, k) =>
						0.5 *
						(2 * b[k] +
							(c[k] - a[k]) * t +
							(2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t +
							(3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3),
				),
			);
		}
	}

	let { x, y } = TAIL_START;
	let angle = 0;
	const step = TAIL_LENGTH / TAIL_STEPS;
	for (let i = 0; i <= TAIL_STEPS; i++) {
		const progress = i / TAIL_STEPS;
		spine.push([x, y, mix(36, 12, progress ** 0.8)]);
		angle -= (step / mix(52, 14.5, progress ** 0.75)) * tail;
		x += Math.cos(angle) * step;
		y += Math.sin(angle) * step;
	}
	return spine;
}

/** Outline of the spine as a band with a rounded end. */
function bandPath(spine: SpinePoint[], tip = 1) {
	const outer: string[] = [];
	const inner: string[] = [];
	spine.forEach(([x, y, width, innerX, innerY], i) => {
		const before = spine[Math.max(0, i - 1)];
		const after = spine[Math.min(spine.length - 1, i + 1)];
		const length = Math.hypot(after[0] - before[0], after[1] - before[1]);
		const normalX = -(after[1] - before[1]) / length;
		const normalY = (after[0] - before[0]) / length;
		outer.push(
			`${round(x + (normalX * width) / 2)} ${round(y + (normalY * width) / 2)}`,
		);
		inner.unshift(
			`${round(innerX ?? x - (normalX * width) / 2)} ${round(innerY ?? y - (normalY * width) / 2)}`,
		);
	});

	const [fromX, fromY] = outer[outer.length - 1].split(" ").map(Number);
	const [toX, toY] = inner[0].split(" ").map(Number);
	const radius = round(Math.hypot(fromX - toX, fromY - toY) / 2);
	const rotation = round(
		(Math.atan2(toY - fromY, toX - fromX) * 180) / Math.PI,
	);
	return `M${outer.join("L")}A${radius} ${round(radius * tip)} ${rotation} 0 0 ${inner.join("L")}Z`;
}

/** The slice of the eye covered by an eyelid. `side` is -1 for the upper one, 1 for the lower. */
function eyelid(
	eye: { x: number; y: number; radius: number },
	closed: number,
	tilt: number,
	side: -1 | 1,
) {
	if (closed <= 0.01) {
		return "M0 0";
	}
	const { x, y, radius } = eye;
	const half = Math.acos(Math.max(-1, 1 - 2 * Math.min(closed, 0.999)));
	const center = ((side * 90 + tilt) * Math.PI) / 180;
	const point = (angle: number) =>
		`${round(x + Math.cos(angle) * radius)} ${round(y + Math.sin(angle) * radius)}`;
	return `M${point(center - half)}A${radius} ${radius} 0 ${half > Math.PI / 2 ? 1 : 0} 1 ${point(center + half)}Z`;
}

function drawMouth({ mouth, mouthOpen }: Pose) {
	const y = 97 - mouth * 2;
	if (mouthOpen > 0.05) {
		return `M170 ${round(y - 3)}C184 ${round(y + 3)} 204 ${round(y + 2)} 221 ${round(y - 7)}C222 ${round(y + 14 * mouthOpen)} 178 ${round(y + 18 * mouthOpen)} 170 ${round(y - 3)}Z`;
	}
	const curve = round(y + mouth * 9);
	return `M178 ${round(y - mouth * 5)}C184 ${curve} 204 ${curve} 221 ${round(y - mouth * 3)}`;
}

function set(node: SVGElement, attrs: Record<string, string | number>) {
	for (const [key, value] of Object.entries(attrs)) {
		if (node.getAttribute(key) !== String(value)) {
			node.setAttribute(key, String(value));
		}
	}
}

/** Keep the drawing mounted. A blink never rebuilds the spiral. */
export function createMascot(
	root: SVGSVGElement,
	[main, edge, soft]: SkinColors,
) {
	root.replaceChildren();
	function add(
		tag: string,
		attrs: Record<string, string | number> = {},
		parent: SVGElement = root,
	) {
		const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
		set(node, attrs);
		parent.append(node);
		return node;
	}
	const crest = add("path", { d: CREST });
	const body = add("path");
	const color = add("path");
	const spots = SPOTS.map(() => add("circle"));
	const head = add("path", { d: HEAD });
	const lid = { x: 163, y: 57, radius: 33.6 };
	const rim = add("circle", { cx: 163, cy: 57, r: 40 });
	const eye = add("g");
	add("circle", { cx: 163, cy: 57, r: 33, fill: EYE }, eye);
	const pupil = add("g", {}, eye);
	add("circle", { r: 13, fill: INK }, pupil);
	add("circle", { cx: 4, cy: -5, r: 3.6, fill: EYE }, pupil);
	const upper = add("path", { fill: edge }, eye);
	const lower = add("path", { fill: edge }, eye);
	const closed = add("path", {
		d: "M140 57 Q163 75 186 57",
		stroke: INK,
		"stroke-width": 5,
		"stroke-linecap": "round",
	});
	const mouth = add("path", { "stroke-width": 5, "stroke-linecap": "round" });
	let previous: Pose | undefined;
	let spine: SpinePoint[] = [];
	let outline = "";
	let ink = INK;

	return function paint(pose: Pose) {
		const last = previous;
		previous = pose;
		const tailChanged = last?.tail !== pose.tail;
		const colorChanged = last?.color !== pose.color;
		if (colorChanged) {
			const faded = Math.max(0, 1 - pose.color / 0.12);
			const hidden = mixColors(edge, soft, faded);
			const visible = mixColors(main, hidden, faded);
			ink = faded > 0.5 ? edge : INK;
			for (const part of [crest, body]) {
				set(part, { fill: hidden });
			}
			for (const part of [color, head, rim, ...spots]) {
				set(part, { fill: visible });
			}
		}
		if (tailChanged) {
			spine = buildSpine(pose.tail);
			outline = bandPath(spine);
			set(body, { d: outline });
		}
		const end = Math.round(pose.color * (spine.length - 1));
		if (
			colorChanged ||
			(tailChanged && end + 13 >= spine.length - TAIL_STEPS - 1)
		) {
			const full = pose.color >= 0.99;
			set(color, {
				d: full
					? outline
					: end <= 1
						? "M0 0"
						: bandPath(spine.slice(0, end + 1), 0.35),
			});
			SPOTS.forEach(([ahead, side, size], i) => {
				const index = end + ahead;
				if (full || end <= 1 || index >= spine.length) {
					set(spots[i], { r: 0 });
					return;
				}
				const [x, y, width] = spine[index];
				const [bx, by] = spine[index - 1];
				const offset = (side * width) / (Math.hypot(x - bx, y - by) || 1);
				set(spots[i], {
					cx: round(x - (y - by) * offset),
					cy: round(y + (x - bx) * offset),
					r: round(size * width),
				});
			});
		}
		if (
			last?.pupilX !== pose.pupilX ||
			last.pupilY !== pose.pupilY ||
			last.pupilSize !== pose.pupilSize
		) {
			set(pupil, {
				transform: `translate(${163 + pose.pupilX} ${57 + pose.pupilY}) scale(${pose.pupilSize})`,
			});
		}
		if (last?.eyelid !== pose.eyelid || last.eyelidTilt !== pose.eyelidTilt) {
			set(upper, { d: eyelid(lid, pose.eyelid, pose.eyelidTilt, -1) });
		}
		if (
			last?.eyelid !== pose.eyelid ||
			last.lowerEyelid !== pose.lowerEyelid ||
			colorChanged
		) {
			const blink = Math.max(
				0,
				Math.min(1, (pose.eyelid + pose.lowerEyelid - 0.8) / 0.14),
			);
			set(eye, { opacity: 1 - blink });
			set(closed, { opacity: blink, stroke: ink });
		}
		if (last?.lowerEyelid !== pose.lowerEyelid) {
			set(lower, { d: eyelid(lid, pose.lowerEyelid, 0, 1) });
		}
		if (
			colorChanged ||
			last?.mouth !== pose.mouth ||
			last.mouthOpen !== pose.mouthOpen
		) {
			const open = pose.mouthOpen > 0.05;
			set(mouth, {
				d: drawMouth(pose),
				fill: open ? ink : "none",
				stroke: open ? "none" : ink,
			});
		}
	};
}
