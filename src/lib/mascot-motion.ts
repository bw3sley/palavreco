import type { Pose, PoseId } from "@/constants/poses";

/** A bit of life around the pose: tail, sideways looks and blinks. */
export function animatePose(base: Pose, poseId: PoseId, ms: number): Pose {
	const pose = { ...base, tail: base.tail + Math.sin(ms / 900) * 0.025 };

	const look = ms % 5200;
	const looksAround = poseId === "suspicious" || poseId === "hidden";
	if (looksAround && look > 2300 && look < 3300) {
		pose.pupilX *= Math.cos(
			Math.min(1, (look - 2300) / 160, (3300 - look) / 160) * Math.PI,
		);
	}

	const blink = ms % 4100;
	if (blink < 200) {
		pose.eyelid +=
			(1 - pose.lowerEyelid - pose.eyelid) * Math.sin((blink / 200) * Math.PI);
	}

	if (poseId === "caught") {
		pose.pupilX += Math.sin(ms / 45) * 1.2;
	}
	if (poseId === "winner") {
		pose.mouthOpen *= 0.85 + 0.15 * Math.sin(ms / 110);
	}
	return pose;
}
