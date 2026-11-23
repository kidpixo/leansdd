---
name: leansdd-map-enrich
description: 'Load this skill when asked to derive an architectural view over the existing Lean SDD project map (observed vs. intended vs. inferred structure, hotspots, inconsistencies) — optional, report-only, never edits the map directly.'
---

# Lean SDD map enrichment (derived architectural view)

Produces a report-only architectural view layered on the existing map
(`01_STRUCTURE.md` + `SYMBOLS.txt`). Requires the map to be enabled
(`Map threshold:` in `00_CONSTRAINTS.md`); if it is off, report that and stop —
do not propose the map here, that is the `leansdd-map` flow.

This skill is a **derived view**: its output is never a source of truth, never
normative, and never written into `01_STRUCTURE.md` directly. If the map itself
turns out to be stale, follow the `leansdd-map` refresh flow instead of fixing
it inside this view.

## Distinguish three kinds of structure

Label every statement in the report as one of:

- **Observed** — read directly from code (file names, imports, call paths).
  Cite the file or symbol.
- **Intended** — stated by `01_STRUCTURE.md`, `00_PHILOSOPHY.md`, or an Active
  ADR. Cite the source.
- **Inferred** — the agent's interpretation. Mark explicitly
  `(inferred — confirm)`.

## Analyze

1. Bounded scan: top two directory levels, entry points, and the areas the
   human names. Grep `SYMBOLS.txt` to locate code; never read it whole.
2. Components and responsibilities, dependencies, data flow, boundaries —
   same vocabulary as the map template.
3. Hotspots: high fan-in/fan-out modules, cyclic dependencies, duplicated
   responsibility. Report observations, not judgments of quality.
4. Inconsistencies: intended structure vs. observed structure. These are the
   most valuable findings — state which side is likely stale.
5. Impact areas: if the human names a phase or change, list which modules it
   plausibly touches (inferred, not proven).

Diagrams are optional representations, never required; text is fine.

## Report

Present findings as: statement, kind (observed / intended / inferred), evidence,
suggested owner action (update map / update code / human decides). End with
"no files were modified." If the human then wants a change, route it through
`leansdd-map` (map) or `leansdd-adr` (if an ADR turns out to be wrong).
