import { type FormEvent, useState } from "react";
import { Header } from "@/components/header";
import { Layout } from "@/components/layout";
import { MascotPanel } from "@/components/mascot-panel";
import { TextField } from "@/components/text-field";
import { Button } from "@/components/ui/button";
import { isSameText } from "@/lib/text";
import { useGameStore } from "@/stores/game-store";
import { useUiStore } from "@/stores/ui-store";

const FORM_ID = "words-form";

/** Where the host types the two words. */
export function WordsPage() {
	const startMatch = useGameStore((state) => state.startMatch);
	const goTo = useUiStore((state) => state.goTo);
	const [wordA, setWordA] = useState("");
	const [wordB, setWordB] = useState("");
	const isFilled = !!wordA.trim() && !!wordB.trim();
	const isRepeated = isFilled && isSameText(wordA, wordB);
	const canStart = isFilled && !isRepeated;

	function handleSubmit(event: FormEvent) {
		event.preventDefault();
		if (canStart) {
			startMatch([wordA.trim(), wordB.trim()]);
			goTo("match");
		}
	}

	return (
		<Layout
			header={<Header onBack={() => goTo("config")} />}
			title="Duas palavras parecidas"
			panel={<MascotPanel pose="thinking" />}
			footer={
				<Button type="submit" form={FORM_ID} disabled={!canStart}>
					Embaralhar e começar
				</Button>
			}
		>
			<p className="text-muted-foreground">
				O app sorteia quem será o camaleão e com qual palavra ele fica.
			</p>
			<form
				id={FORM_ID}
				onSubmit={handleSubmit}
				className="flex flex-col gap-4 short:gap-3"
			>
				<TextField
					id="word-a"
					label="Uma palavra"
					value={wordA}
					onChange={(event) => setWordA(event.target.value)}
					placeholder="Ex.: praia"
					autoCapitalize="sentences"
				/>
				<TextField
					id="word-b"
					label="Outra parecida"
					value={wordB}
					onChange={(event) => setWordB(event.target.value)}
					placeholder="Ex.: piscina"
					autoCapitalize="sentences"
					error={
						isRepeated ? "As duas são iguais. Troque uma delas." : undefined
					}
				/>
			</form>
		</Layout>
	);
}
