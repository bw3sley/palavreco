import { ChoiceField } from "@/components/choice-field";
import { Header } from "@/components/header";
import { Layout } from "@/components/layout";
import { MascotPanel } from "@/components/mascot-panel";
import { SwitchField } from "@/components/switch-field";
import { TextField } from "@/components/text-field";
import { Button } from "@/components/ui/button";
import { isSameText } from "@/lib/text";
import { useGameStore } from "@/stores/game-store";
import { useUiStore } from "@/stores/ui-store";

export function ConfigPage() {
	const { players, config, updateConfig } = useGameStore();
	const { goTo, startNewMatch } = useUiStore();
	const { hasHost, hostName, secretVoting, questions, notes } = config;
	const hostAsPlayer = hasHost
		? players.find((name) => isSameText(name, hostName))
		: undefined;
	const isHostMissing = hasHost && !hostName.trim();

	return (
		<Layout
			header={<Header onBack={() => goTo("players")} />}
			title="Como vai ser?"
			panel={<MascotPanel pose="attentive" />}
			footer={
				<>
					<Button
						disabled={isHostMissing || !!hostAsPlayer}
						onClick={startNewMatch}
					>
						{isHostMissing && "Falta o nome do mestre"}
						{!isHostMissing && (hasHost ? "Escolher as palavras" : "Começar")}
					</Button>
				</>
			}
		>
			<div className="flex flex-col gap-6 pt-2">
				<ChoiceField
					label="Quem escolhe as palavras"
					value={hasHost ? "host" : "app"}
					options={[
						{ value: "app", label: "O app" },
						{ value: "host", label: "Um mestre" },
					]}
					onValueChange={(value) =>
						updateConfig({
							hasHost: value === "host",
							questions: value === "host",
						})
					}
				/>
				{hasHost && (
					<TextField
						id="host-name"
						label="Nome do mestre"
						value={hostName}
						onChange={(event) => updateConfig({ hostName: event.target.value })}
						autoCapitalize="words"
						error={
							hostAsPlayer &&
							`${hostAsPlayer} já está na lista de quem joga. O mestre fica de fora.`
						}
					/>
				)}
				<ChoiceField
					label="Votação"
					value={secretVoting ? "secret" : "open"}
					options={[
						{ value: "open", label: "Aberta" },
						{ value: "secret", label: "Secreta" },
					]}
					onValueChange={(value) =>
						updateConfig({ secretVoting: value === "secret" })
					}
				/>
				<SwitchField
					title="Sortear quem começa"
					description={
						config.randomStart
							? "Depois da primeira rodada, a vez de começar passa para a próxima pessoa."
							: `${players[0]} começa todas as rodadas.`
					}
					checked={config.randomStart}
					onCheckedChange={(randomStart) => updateConfig({ randomStart })}
				/>
				<SwitchField
					title="Perguntas"
					description={
						hasHost
							? "O mestre pergunta em voz alta."
							: "O app mostra uma por rodada."
					}
					checked={questions}
					onCheckedChange={(checked) => updateConfig({ questions: checked })}
				/>
				<SwitchField
					title="Anotar respostas"
					description="Digite na vez de cada um e releia na hora de votar."
					checked={notes}
					onCheckedChange={(checked) => updateConfig({ notes: checked })}
				/>
			</div>
		</Layout>
	);
}
