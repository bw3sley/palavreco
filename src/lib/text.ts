/** "Máquina " and "maquina" are the same thing. */
export function normalize(text: string) {
	return text
		.normalize("NFD")
		.replace(/\p{M}/gu, "")
		.toLowerCase()
		.replace(/\s+/g, " ")
		.trim();
}

export function isSameText(a: string, b: string) {
	return normalize(a) === normalize(b);
}

export function joinNames(names: string[]) {
	return new Intl.ListFormat("pt-BR").format(names);
}
