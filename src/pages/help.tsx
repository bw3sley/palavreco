import { Header } from "@/components/header";
import { HowToPlay } from "@/components/how-to-play";
import { Layout } from "@/components/layout";
import { MascotPanel } from "@/components/mascot-panel";
import { Button } from "@/components/ui/button";
import { useUiStore } from "@/stores/ui-store";

export function HelpPage() {
	const goTo = useUiStore((state) => state.goTo);

	return (
		<Layout
			header={<Header onBack={() => goTo("home")} />}
			title="Como jogar"
			panel={<MascotPanel pose="attentive" />}
			footer={
				<>
					<Button onClick={() => goTo("home")}>Entendi</Button>
				</>
			}
		>
			<HowToPlay />
		</Layout>
	);
}
