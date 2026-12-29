import { Mascot } from "@/components/mascot";

/** What everybody can see: no word, and the same mascot for all. */
export function CardBack({ text }: { text: string }) {
	return (
		<>
			<Mascot pose="suspicious" surface="card" />
			<span className="text-lg font-bold">{text}</span>
		</>
	);
}
