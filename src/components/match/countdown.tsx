import { useState } from "react";
import { useInterval } from "react-use";

const SECONDS = 3;

export function Countdown({ onFinish }: { onFinish: () => void }) {
	const [seconds, setSeconds] = useState(SECONDS);

	useInterval(() => {
		if (seconds > 1) {
			setSeconds(seconds - 1);
		} else {
			onFinish();
		}
	}, 1000);

	return (
		<main
			aria-live="assertive"
			className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-primary font-display text-xl font-extrabold text-primary-foreground"
		>
			<span key={seconds} className="animate-count text-9xl">
				{seconds}
			</span>
			<p>Preparem o dedo</p>
		</main>
	);
}
