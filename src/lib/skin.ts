import { type SkinColors, type SkinId, SKINS } from "@/constants/skins";

/** Where the mascot is drawn. */
export type MascotSurface = "page" | "card" | "panel";

/** Fills in the tokens that `index.css` leaves open: theme and skin. */
export function applyAppearance(skinId: SkinId, isDark: boolean) {
	const skin = SKINS[skinId];
	const [main, edge, soft] = isDark ? skin.dark : skin.light;
	const tokens = {
		"--primary": main,
		"--primary-edge": edge,
		"--primary-soft": soft,
		"--primary-text": isDark ? main : skin.text,
		"--primary-foreground": isDark ? "#17201B" : skin.foreground,
	};
	const root = document.documentElement;
	root.dataset.theme = isDark ? "dark" : "light";
	for (const [name, value] of Object.entries(tokens)) {
		root.style.setProperty(name, value);
	}
	document
		.querySelector('meta[name="theme-color"]')
		?.setAttribute("content", isDark ? "#141A17" : "#FFFFFF");
}

/** On cards and panels, which are filled with the skin color, the body goes light to stand out. */
export function getMascotColors(
	skinId: SkinId,
	isDark: boolean,
	surface: MascotSurface,
): SkinColors {
	const { light, dark } = SKINS[skinId];
	const colors = isDark ? dark : light;
	if (surface === "page" || (surface === "panel" && isDark)) {
		return colors;
	}
	return [light[2], colors[1], colors[0]];
}
