/** Dependency-free validator for data/symptom-triage.json. */
import { readFileSync } from "node:fs";

const errors = [];
const err = (m) => errors.push(m);
const d = JSON.parse(readFileSync(new URL("../data/symptom-triage.json", import.meta.url), "utf8"));

if (d.meta?.license !== "CC-BY-4.0") err("meta.license must be CC-BY-4.0");
if (!d.meta?.last_review) err("meta.last_review required (this dataset ships reviewed)");
const SPECIES = new Set(["cat", "dog", "rabbit_rodent", "bird", "reptile", "exotic", "ferret"]);
const LEVELS = new Set(["red", "orange"]);
const ids = new Set();
if (!Array.isArray(d.signs) || d.signs.length < 20) err("signs: expected 20+ entries");
for (const s of d.signs ?? []) {
	const at = `sign ${s.id ?? "?"}`;
	if (!s.id || ids.has(s.id)) err(`${at}: id missing/duplicate`);
	ids.add(s.id);
	if (!LEVELS.has(s.level)) err(`${at}: bad level ${s.level}`);
	if (!Array.isArray(s.species) || !s.species.length) err(`${at}: species required`);
	for (const sp of s.species ?? []) if (!SPECIES.has(sp)) err(`${at}: unknown species ${sp}`);
	for (const lang of ["en", "ru"]) {
		if (typeof s.label?.[lang] !== "string" || s.label[lang].length < 5) err(`${at}: label.${lang} missing/short`);
	}
}
// A documented code no sign carries makes every filter by it answer "no warning signs" (the 1.0.0 ferret bug).
const used = new Set((d.signs ?? []).flatMap((s) => s.species ?? []));
for (const sp of SPECIES) {
	if (!used.has(sp)) err(`species ${sp}: documented but not set on any sign`);
	if (!d.meta?.species?.[sp]?.en || !d.meta?.species?.[sp]?.ru) err(`meta.species.${sp}: en/ru description required`);
}
if (d.meta?.changelog?.at(-1)?.version !== d.meta?.version) err("meta.changelog: last entry must describe meta.version");
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log(`OK: ${d.signs.length} signs, ${ids.size} unique ids`);
