export type PoseId =
	| "suspicious"
	| "attentive"
	| "thinking"
	| "hidden"
	| "caught"
	| "winner";

export interface Pose {
	/** how far the visible color goes down the body: 0 is gone, 1 is whole */
	color: number;
	/** 1 is fully curled */
	tail: number;
	/** 0 open, 1 closed */
	eyelid: number;
	eyelidTilt: number;
	/** 0 open, 1 closed */
	lowerEyelid: number;
	pupilX: number;
	pupilY: number;
	pupilSize: number;
	/** -1 sad, 1 smile */
	mouth: number;
	mouthOpen: number;
}

export const POSES: Record<PoseId, Pose> = {
	suspicious: {
		color: 0.36,
		tail: 1,
		eyelid: 0.46,
		eyelidTilt: 8,
		lowerEyelid: 0,
		pupilX: 11,
		pupilY: 3,
		pupilSize: 1,
		mouth: 0.45,
		mouthOpen: 0,
	},
	attentive: {
		color: 0.46,
		tail: 0.94,
		eyelid: 0.1,
		eyelidTilt: 0,
		lowerEyelid: 0,
		pupilX: 5,
		pupilY: 0,
		pupilSize: 1.15,
		mouth: 0.5,
		mouthOpen: 0,
	},
	thinking: {
		color: 0.36,
		tail: 1.04,
		eyelid: 0.24,
		eyelidTilt: -8,
		lowerEyelid: 0,
		pupilX: -5,
		pupilY: -8,
		pupilSize: 0.95,
		mouth: -0.15,
		mouthOpen: 0,
	},
	hidden: {
		color: 0,
		tail: 1.03,
		eyelid: 0.5,
		eyelidTilt: 0,
		lowerEyelid: 0.12,
		pupilX: 11,
		pupilY: 2,
		pupilSize: 1,
		mouth: 0.5,
		mouthOpen: 0,
	},
	caught: {
		color: 1,
		tail: 0.82,
		eyelid: 0,
		eyelidTilt: 0,
		lowerEyelid: 0,
		pupilX: 2,
		pupilY: 0,
		pupilSize: 0.5,
		mouth: -0.8,
		mouthOpen: 0,
	},
	winner: {
		color: 1,
		tail: 1.03,
		eyelid: 0.34,
		eyelidTilt: 14,
		lowerEyelid: 0.26,
		pupilX: 8,
		pupilY: 0,
		pupilSize: 1,
		mouth: 1,
		mouthOpen: 0.45,
	},
};
