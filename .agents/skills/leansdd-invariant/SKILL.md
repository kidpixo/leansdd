---
name: leansdd-invariant
description: 'Load this skill when asked to propose engineering invariants from recurring review corrections, incidents, or regressions — drafts Proposed constraints for 00_CONSTRAINTS.md or Proposed ADRs; nothing becomes normative without human approval.'
---

# Lean SDD invariant discovery (propose constraints)

Identifies recurring patterns that deserve promotion into hard rules, and drafts
them as `Proposed` — nothing more. Human approval through the normal
`Proposed → Active` flow is the only path to normative status.

## Where invariants live

- Project-wide hard rules → `00_CONSTRAINTS.md` (Forbidden Technologies /
  Patterns, Required Technologies, External Boundaries).
- Rules with a resulting spec, scope, and verification → an ADR.

Never create a new artifact class for invariants; the two above are the whole
registry.

## Discover (opt-in, bounded)

Sources, in order of reliability:

1. Existing `Proposed` ADRs and constraint candidates already flagged in
   REPORT steps.
2. Recurring review corrections the human names ("you had to fix X three
   times").
3. Incident or regression notes the human points at. Do not mine archives or
   full git history unasked.

## Propose

For each candidate invariant:

- **Statement** — one testable rule sentence ("must" / "must never").
- **Evidence** — the concrete recurrences that motivate it. No evidence, no
  candidate.
- **Home** — constraint or ADR, and why.
- **Verification** — for an ADR: a runnable command or test id with expected
  result, or `manual: <steps>`. For a constraint: how an agent would detect a
  violation. An uncheckable rule is a convention, not a constraint — say so.
- **Scope** — paths or `*`.

Draft constraints as ready-to-paste text, but **do not write any file**. The
human pastes, edits, or discards. Generalizing three data points into a rule is
inference — label the proposal `(inferred — confirm)` throughout.
