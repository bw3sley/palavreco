import { describe, expect, it } from "vitest";
import { isSameText, joinNames } from "@/lib/text";

describe("isSameText", () => {
	it("ignores accents, case and extra spaces", () => {
		expect(isSameText("Máquina  de lavar", "maquina de lavar ")).toBe(true);
		expect(isSameText("praia", "piscina")).toBe(false);
	});
});

describe("joinNames", () => {
	it("joins in Portuguese", () => {
		expect(joinNames(["Ana", "Bruno", "Lúcia"])).toBe("Ana, Bruno e Lúcia");
	});
});
