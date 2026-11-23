---
name: leansdd-distill
description: 'Load this skill when asked to distil implementation decisions from the current conversation or working notes into Proposed ADRs (or updates to existing ones). The agent must never convert an inferred detail into an Active decision.'
---

# Lean SDD distillation (decisions from discussions)

Captures consequential implementation decisions that would otherwise stay
hidden in agent conversations or code changes, by drafting them as `Proposed`
ADRs via the `leansdd-adr` flow. Not every choice warrants an ADR — ordinary
implementation choices stay ordinary. When unsure, list the candidate and let
the human pick.

## Candidates

A decision is a candidate when it changes architecture, externally observable
behavior, important algorithms, data contracts, or a project constraint — the
same bar as the AGENTS.md ADR rule. For each candidate collect:

- the question or decision, and whether a human or the agent proposed it
- the selected option and the important alternatives considered
- rationale and consequences (affected areas, Scope paths)
- approval state: always starts as pending — `Proposed`

## Draft

1. Draft the ADR content (Context, Decision, Resulting Specification,
   Alternatives, Consequences, Verification). Never invent facts; mark guesses
   `(inferred — confirm)`.
2. Draft a `## Verification` section: runnable command or test id with expected
   result per check, or `manual: <steps>`. A decision that cannot be verified
   stays `Proposed` and is flagged for the human.
3. If the draft contradicts an Active ADR or constraint, surface it: the flow
   is explicit supersession or a `Waiver`, never silent divergence.
4. If the decision only *updates* an existing ADR's details without changing
   its contract, propose an edit to that ADR instead of a new one.
5. **Stop before writing.** Present the drafts. The human approves, edits, or
   discards; only then apply the `leansdd-adr` create flow (which writes the
   file and index row atomically and stamps via `leansdd-check.py`).

The agent must not silently convert an inferred implementation detail into an
approved decision — `Proposed` is the ceiling for anything this skill produces.
