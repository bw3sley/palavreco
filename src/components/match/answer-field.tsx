import { Mic, Square } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { answerKey, type Match } from "@/lib/game";
import { useGameStore } from "@/stores/game-store";
import { useUiStore } from "@/stores/ui-store";

interface Recognition {
	lang: string;
	start(): void;
	abort(): void;
	onresult(event: { results: SpeechRecognitionResultList }): void;
	onerror(event: { error: string }): void;
	onend(): void;
}

const browser = window as Window & {
	SpeechRecognition?: new () => Recognition;
	webkitSpeechRecognition?: new () => Recognition;
};
const Speech = browser.SpeechRecognition ?? browser.webkitSpeechRecognition;
const limit = 200;

interface AnswerFieldProps {
	match: Match;
	player: number;
}

export function AnswerField({ match, player }: AnswerFieldProps) {
	const setAnswer = useGameStore((state) => state.setAnswer);
	const answer = match.answers[answerKey(match.round, player)] ?? "";
	const dialog = useUiStore((state) => state.dialog);
	const active = useRef<Recognition | null>(null);
	const [listening, setListening] = useState(false);
	const [message, setMessage] = useState("");

	function cancel() {
		const session = active.current;
		active.current = null;
		session?.abort();
		setListening(false);
		setMessage("");
	}

	useLayoutEffect(() => {
		function hide() {
			if (document.hidden) {
				cancel();
			}
		}
		document.addEventListener("visibilitychange", hide);
		return () => {
			document.removeEventListener("visibilitychange", hide);
			cancel();
		};
	}, [dialog]);

	function dictate() {
		if (!Speech) {
			return;
		}
		if (active.current) {
			return cancel();
		}

		setMessage("");
		try {
			const session = new Speech();
			active.current = session;
			session.lang = "pt-BR";
			function finish(status: string) {
				if (active.current !== session) {
					return;
				}
				active.current = null;
				setListening(false);
				setMessage(status);
			}
			session.onresult = ({ results }) => {
				if (active.current !== session) {
					return;
				}
				const text = results[0]?.[0]?.transcript.trim();
				if (!text) {
					return finish("Não entendi. Tente de novo ou digite.");
				}
				const next = [answer.trimEnd(), text].filter(Boolean).join(" ");
				if (next.length > limit) {
					return finish(
						"A resposta passou de 200 caracteres. Dite algo mais curto.",
					);
				}
				setAnswer(player, next);
				finish("");
			};
			session.onerror = ({ error }) => {
				finish(
					error === "not-allowed"
						? "Permita o acesso ao microfone ou digite."
						: "Não consegui ouvir. Tente de novo ou digite.",
				);
			};
			session.onend = () => finish("Não entendi. Tente de novo ou digite.");
			setListening(true);
			session.start();
		} catch {
			cancel();
			setMessage("O ditado está indisponível. Digite a resposta.");
		}
	}

	return (
		<div className="flex flex-col gap-2">
			<Label htmlFor="answer">O que {match.players[player]} respondeu</Label>
			<Textarea
				id="answer"
				rows={3}
				maxLength={limit}
				value={answer}
				onChange={(event) => {
					cancel();
					setAnswer(player, event.target.value);
				}}
			/>
			{Speech && (
				<>
					<Button variant="outline" size="sm" onClick={dictate}>
						{listening ? <Square size={18} /> : <Mic size={18} />}
						{listening ? "Ouvindo… Cancelar" : "Ditar resposta"}
					</Button>
					<p role="status" className="text-sm text-muted-foreground">
						{message ||
							"O navegador pode enviar o áudio pela internet para transcrever."}
					</p>
				</>
			)}
		</div>
	);
}
