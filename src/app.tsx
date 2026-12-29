import { useEffect, useLayoutEffect } from "react";
import { ActiveDialog } from "@/components/dialogs/active-dialog";
import { useBanner } from "@/hooks/use-banner";
import { useDarkMode } from "@/hooks/use-dark-mode";
import { applyAppearance } from "@/lib/skin";
import { ConfigPage } from "@/pages/config";
import { HelpPage } from "@/pages/help";
import { HomePage } from "@/pages/home";
import { MatchPage } from "@/pages/match";
import { PlayersPage } from "@/pages/players";
import { WordsPage } from "@/pages/words";
import { useGameStore } from "@/stores/game-store";
import { useUiStore } from "@/stores/ui-store";

export function App() {
	const page = useUiStore((state) => state.page);
	const skin = useGameStore((state) => state.skin);
	const phase = useGameStore((state) => state.match?.phase);
	const turn = useGameStore((state) => state.match?.turn);
	const isDark = useDarkMode();
	const banner = useBanner();

	useLayoutEffect(() => applyAppearance(skin, isDark), [skin, isDark]);

	useEffect(() => {
		// the braces matter: newer browsers return a Promise, which React would take as a cleanup
		window.scrollTo(0, 0);
	}, [page, phase, turn]);

	return (
		<>
			{page === "home" && <HomePage banner={banner} />}
			{page === "help" && <HelpPage />}
			{page === "players" && <PlayersPage />}
			{page === "config" && <ConfigPage />}
			{page === "words" && <WordsPage />}
			{page === "match" && <MatchPage />}
			<ActiveDialog />
		</>
	);
}
