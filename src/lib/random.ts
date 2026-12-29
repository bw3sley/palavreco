export type Rng = () => number;

export function randomIndex(length: number, rng: Rng = Math.random) {
	return Math.floor(rng() * length);
}

export function shuffle<T>(list: T[], rng: Rng = Math.random): T[] {
	const result = [...list];
	for (let i = result.length - 1; i > 0; i--) {
		const j = randomIndex(i + 1, rng);
		[result[i], result[j]] = [result[j], result[i]];
	}
	return result;
}

/** Draws an unused index. When they run out, the list restarts without repeating the last one. */
export function drawUnused(
	total: number,
	used: number[],
	rng: Rng = Math.random,
) {
	const all = Array.from({ length: total }, (_, i) => i);
	const unused = all.filter((i) => !used.includes(i));
	const available = unused.length
		? unused
		: all.filter((i) => i !== used.at(-1));
	const index = available[randomIndex(available.length, rng)];
	return { index, used: unused.length ? [...used, index] : [index] };
}
