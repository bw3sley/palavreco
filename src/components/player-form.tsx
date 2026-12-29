import { Plus } from "lucide-react";
import { type FormEvent, useState } from "react";
import { FieldError } from "@/components/field-error";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { isSameText } from "@/lib/text";
import { useGameStore } from "@/stores/game-store";

export function PlayerForm() {
	const { players, addPlayer } = useGameStore();
	const [name, setName] = useState("");
	const [error, setError] = useState("");

	function handleSubmit(event: FormEvent) {
		event.preventDefault();
		const newName = name.trim().replace(/\s+/g, " ");
		if (!newName) {
			return;
		}
		const existing = players.find((player) => isSameText(player, newName));
		if (existing) {
			setError(`Já tem ${existing} na lista. Use um apelido.`);
			return;
		}
		addPlayer(newName);
		setName("");
	}

	return (
		<form onSubmit={handleSubmit} className="flex flex-col gap-2">
			<div className="flex gap-2">
				<Input
					value={name}
					onChange={(event) => {
						setName(event.target.value);
						setError("");
					}}
					placeholder="Nome da pessoa"
					aria-label="Nome da pessoa"
					maxLength={40}
					autoComplete="off"
					autoCapitalize="words"
					enterKeyHint="done"
					aria-invalid={!!error}
					aria-describedby="player-name-error"
				/>
				<Button
					type="submit"
					variant="outline"
					size="icon-lg"
					aria-label="Adicionar pessoa"
				>
					<Plus />
				</Button>
			</div>
			<FieldError id="player-name-error" message={error} />
		</form>
	);
}
