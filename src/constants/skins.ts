export type SkinId = "leaf" | "macaw" | "grape" | "cherry" | "mango";

/** main, edge (darker), soft (background) */
export type SkinColors = [main: string, edge: string, soft: string];

interface Skin {
	light: SkinColors;
	dark: SkinColors;
	/** skin color dark enough to be read as text on a light background */
	text: string;
	/** text on top of the main color, in the light theme */
	foreground: string;
}

export const SKINS: Record<SkinId, Skin> = {
	leaf: {
		light: ["#1B8040", "#14622E", "#E3F5E8"],
		dark: ["#4CC774", "#2C8A4C", "#1C3526"],
		text: "#17703A",
		foreground: "#FFFFFF",
	},
	macaw: {
		light: ["#1F6FD6", "#144E9B", "#E4EFFC"],
		dark: ["#6BA8F5", "#3B73BA", "#1B2D45"],
		text: "#1A5FB8",
		foreground: "#FFFFFF",
	},
	grape: {
		light: ["#7B45C6", "#562C90", "#F0E8FB"],
		dark: ["#B48AF0", "#7E57B8", "#2E2342"],
		text: "#6B38B2",
		foreground: "#FFFFFF",
	},
	cherry: {
		light: ["#D1365A", "#96213D", "#FDE8ED"],
		dark: ["#F5829B", "#B8506A", "#43212B"],
		text: "#B52A4B",
		foreground: "#FFFFFF",
	},
	mango: {
		light: ["#FFB81F", "#C78500", "#FFF3D6"],
		dark: ["#FFC64A", "#BD8A1C", "#3B2F16"],
		text: "#8A5A00",
		foreground: "#17201B",
	},
};

export const SKIN_IDS = Object.keys(SKINS) as SkinId[];
