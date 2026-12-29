import { POSES, type Pose, type PoseId } from "@/constants/poses";
import { mixPoses } from "@/lib/mascot-drawing";

const CHANGE = 250;
const FADE = 900;

export function initialPose(id: PoseId): Pose {
	switch (id) {
		case "hidden":
			return POSES.thinking;
		case "caught":
		case "winner":
			return { ...POSES.attentive, color: 1, tail: 1 };
		default:
			return POSES[id];
	}
}

export function reactionDuration(id: PoseId) {
	if (id === "caught") {
		return CHANGE + 420;
	}
	if (id === "winner") {
		return CHANGE + 2 * 240;
	}
	return Infinity;
}

/** Elapsed time starts at zero for every player. Never randomize the card. */
export function animatePose(from: Pose, id: PoseId, ms: number): Pose {
	const target = POSES[id];
	const duration = id === "hidden" ? FADE : CHANGE;
	const t = Math.min(1, ms / duration);
	const pose =
		t === 1 || from === target
			? { ...target }
			: mixPoses(from, target, id === "hidden" ? t : 1 - (1 - t) ** 3);
	const elapsed = Math.max(0, ms - CHANGE);
	if (id === "caught") {
		if (elapsed < 420) {
			pose.pupilX += Math.sin(elapsed / 45) * 1.2 * (1 - elapsed / 420);
		}
		return pose;
	}
	if (id === "winner") {
		if (elapsed < 480) {
			const laugh = Math.sin((Math.PI * (elapsed % 240)) / 240);
			pose.mouthOpen += 0.82 * laugh;
			pose.lowerEyelid += 0.18 * laugh;
		}
		return pose;
	}

	const cycle = ms % (3 * 4100);
	for (const start of [3300, 5200 + 2300, 5200 + 2300 + 240, 2 * 5200]) {
		const blink = cycle - start;
		if (blink >= 0 && blink < 200) {
			pose.eyelid +=
				(1 - pose.lowerEyelid - pose.eyelid) *
				Math.sin((Math.PI * blink) / 200);
		}
	}

	if (id === "suspicious" || id === "hidden") {
		const look = cycle < 5200 ? cycle - 2300 : cycle - 5200 - 3300;
		if (look > 0 && look < 1000) {
			pose.pupilX *= Math.cos(
				Math.PI * Math.min(1, look / 120, (1000 - look) / 250),
			);
		}
	}
	const tailTime = (ms % 5200) - 900;
	if (tailTime > 0 && tailTime < 1800) {
		const curl = Math.sin((Math.PI * tailTime) / 1800) ** 2;
		const amplitude =
			id === "attentive" ? -0.022 : target.tail > 1 ? -0.04 : 0.04;
		pose.tail += amplitude * curl;
		if (id === "thinking") {
			pose.pupilY -= 3 * curl;
			pose.eyelid += 0.05 * curl;
		}
	}
	return pose;
}
