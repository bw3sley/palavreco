import { describe, expect, it } from "vitest";
import { POSES } from "@/constants/poses";
import {
	animatePose,
	initialPose,
	reactionDuration,
} from "@/lib/mascot-motion";

describe("mascot motion", () => {
	it("starts each card at rest and repeats the same glance and double blink", () => {
		function card(ms: number) {
			return animatePose(initialPose("suspicious"), "suspicious", ms);
		}
		expect(card(0)).toEqual(POSES.suspicious);
		expect(card(2420).pupilX).toBe(-11);
		expect(card(3300).pupilX).toBe(11);
		expect(card(7600).eyelid).toBeCloseTo(1);
		expect(card(7840).eyelid).toBeCloseTo(1);
		expect(card(7720).eyelid).toBe(POSES.suspicious.eyelid);
	});
	it("camouflages linearly", () => {
		const from = initialPose("hidden");
		expect(animatePose(from, "hidden", 450).color).toBeCloseTo(from.color / 2);
		expect(animatePose(from, "hidden", 900)).toEqual(POSES.hidden);
	});
	it.each(["winner", "caught"] as const)(
		"settles after the %s reaction",
		(id) => {
			const from = initialPose(id);
			expect(animatePose(from, id, 350)).not.toEqual(POSES[id]);
			for (const ms of [reactionDuration(id), 3400, 7600]) {
				expect(animatePose(from, id, ms)).toEqual(POSES[id]);
			}
		},
	);
});
