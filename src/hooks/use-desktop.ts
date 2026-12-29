import { useMedia } from "react-use";

/** Same width as the `desktop` breakpoint in `index.css`. */
export function useDesktop() {
	return useMedia("(min-width: 960px)");
}
