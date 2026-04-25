export function toNumber(v: string | undefined): number | undefined {
	if (!v) {
		return undefined;
	}
	const n = Number(v);
	return Number.isFinite(n) ? n : undefined;
}

/** "30/11/1954" → "1954-11-30" (lex-sortable). */
export function frenchDateToIso(d: string | undefined): string | undefined {
	if (!d) {
		return undefined;
	}
	const m = d.trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
	if (!m) {
		return undefined;
	}
	return `${m[3]}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}`;
}
