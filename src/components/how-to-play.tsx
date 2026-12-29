import { HOW_TO_PLAY } from "@/constants/how-to-play";

export function HowToPlay() {
	return (
		<ol className="flex flex-col gap-4">
			{HOW_TO_PLAY.map(({ title, text }, i) => (
				<li key={title} className="flex">
					<span
						aria-hidden="true"
						className="w-10 shrink-0 font-display text-xl font-extrabold text-primary-text"
					>
						{i + 1}
					</span>
					<span className="flex flex-col gap-1 text-muted-foreground">
						<span className="text-lg font-bold text-foreground">{title}</span>
						{text}
					</span>
				</li>
			))}
		</ol>
	);
}
