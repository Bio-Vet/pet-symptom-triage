# pet-symptom-triage

**Vet-reviewed symptom triage for pets** — 27 warning signs mapped to
species and urgency level: *red* (life-threatening, go to a clinic now)
or *orange* (see a veterinarian today). Bilingual (en/ru).

> **Status: 1.1 — fully reviewed.** The complete sign list, including
> bird, reptile and exotic-pet specifics, was confirmed by the
> veterinarians of the BioVet clinic network (Moscow, round-the-clock
> clinics) on 2026-08-16. Release 1.1.0 (2026-12-23) keeps every sign and
> urgency level: it sets the `ferret` code that 1.0 documented but never
> used and makes the English wording of two signs more exact.

Every pet app that wants to answer "is this an emergency?" reinvents its
own checklist, usually from blog posts. This repo gives developers one
validated, species-aware JSON built from the production triage assistant
used by a real 24/7 clinic network.

## Data

- [`data/symptom-triage.json`](data/symptom-triage.json) — 27 signs, each
  with `id`, urgency `level` (`red` / `orange`), applicable `species`
  (`cat`, `dog`, `rabbit_rodent`, `bird`, `reptile`, `exotic`, `ferret`)
  and a bilingual `label`. `meta.species` explains each code: `exotic` is
  the "ferrets and exotics" group of the checker, `ferret` carries the
  same 15 signs. Release notes are in `meta.changelog`.

Design principle: the tool **deliberately overestimates urgency, never
underestimates it**. No listed sign matched → "green": plan a routine
visit if you are still worried.

Run `npm run validate` for the enforced shape.

## License

Data: CC BY 4.0 — free to use with attribution
("Data: BioVet veterinary clinic network, bio.vet"). Code: MIT.

## Disclaimer

A triage aid, not a diagnosis. When in doubt, call a veterinarian —
telephone advice at a 24/7 clinic is free and faster than searching.

## Live use

These signs power the emergency checker at
[bio.vet/chto-delat](https://bio.vet/chto-delat/). Related datasets:
[pet-food-safety](https://github.com/Bio-Vet/pet-food-safety),
[pet-vital-signs](https://github.com/Bio-Vet/pet-vital-signs).
