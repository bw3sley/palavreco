import { Banner } from "@/components/banner";
import { Header } from "@/components/header";
import { Layout } from "@/components/layout";
import { Logo } from "@/components/logo";
import { Mascot } from "@/components/mascot";
import { MascotPanel } from "@/components/mascot-panel";
import { Button } from "@/components/ui/button";
import type { BannerContent } from "@/hooks/use-banner";
import { useDesktop } from "@/hooks/use-desktop";
import { useGameStore } from "@/stores/game-store";
import { useUiStore } from "@/stores/ui-store";

export function HomePage({ banner }: { banner: BannerContent | null }) {
	const match = useGameStore((state) => state.match);
	const { goTo, openDialog } = useUiStore();
	const isDesktop = useDesktop();
	const pausedMatch = match?.phase === "result" ? null : match;

	return (
		<Layout
			header={<Header onOpenTheme={() => openDialog("theme")} />}
			panel={<MascotPanel pose="suspicious" />}
			footer={
				<>
					{pausedMatch ? (
						<>
							<div className="flex flex-col rounded-2xl bg-secondary p-4 text-muted-foreground">
								<span className="text-lg font-bold text-foreground">
									Partida parada na rodada {pausedMatch.round}
								</span>
								{pausedMatch.players.length} pessoas. As palavras estão
								escondidas.
							</div>
							<Button onClick={() => goTo("match")}>Continuar partida</Button>
							<Button variant="outline" onClick={() => goTo("players")}>
								Começar outra
							</Button>
						</>
					) : (
						<>
							<Button onClick={() => goTo("players")}>Nova partida</Button>
							<Button variant="outline" onClick={() => goTo("help")}>
								Como jogar
							</Button>
						</>
					)}
				</>
			}
		>
			{banner && <Banner {...banner} />}
			<div className="flex flex-col items-center gap-2 pt-[clamp(0px,2dvh,16px)] text-center desktop:items-start desktop:pt-0 desktop:text-left">
				{!isDesktop && (
					<Mascot pose="suspicious" className="short:max-w-[34dvh]" />
				)}
				<Logo />
				<p className="max-w-70 text-muted-foreground desktop:max-w-none">
					Uma pessoa tem a palavra diferente. Nem ela sabe.
				</p>
			</div>
		</Layout>
	);
}
