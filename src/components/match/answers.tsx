import { answerKey, getQuestion, type Match } from "@/lib/game";

/** Everything written down so far, by round. */
export function Answers({ match }: { match: Match }) {
	const rounds = Array.from({ length: match.round }, (_, i) => i + 1)
		.map((round) => ({
			round,
			answers: match.players
				.map((name, player) => ({
					name,
					text: match.answers[answerKey(round, player)]?.trim(),
				}))
				.filter(({ text }) => text),
		}))
		.filter(({ answers }) => answers.length);

	if (!rounds.length) {
		return <p className="text-muted-foreground">Ninguém anotou nada ainda.</p>;
	}

	return (
		<div className="flex flex-col gap-6">
			{rounds.map(({ round, answers }) => (
				<section key={round}>
					<h2 className="text-lg font-bold text-primary-text">
						{getQuestion(match, round) ?? `Rodada ${round}`}
					</h2>
					<dl>
						{answers.map(({ name, text }) => (
							<div key={name} className="border-b border-border py-3">
								<dt className="text-lg font-bold">{name}</dt>
								<dd className="text-muted-foreground">{text}</dd>
							</div>
						))}
					</dl>
				</section>
			))}
		</div>
	);
}
