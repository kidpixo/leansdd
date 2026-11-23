# Changelog

Spec versions are declared at the top of `AGENTS.md` (`Spec version: N`). A project records
the version it was last migrated to in `.ai/00_CONSTRAINTS.md`. Agents flag a mismatch on
OPEN and propose the migration; they never apply it silently.

## Spec version 3

### What changed

- **Derived views (optional):** agent-generated projections over existing artifacts —
  change review briefs, architectural views over the project map, distilled decision
  proposals. A derived view is never a source of truth, never mandatory, and never
  normative: agent output reaches `Proposed` status at most. Three kinds of work stay
  separate: mechanical collection (scripts), agent interpretation, human authority.
- **Delivery vocabulary:** phases in `02_ROADMAP.md` are the framework's only delivery
  concept. They are equivalent to milestones in external management systems (GitHub,
  GitLab, Jira), which may be mentioned as plain text; the framework never parses, stores,
  or depends on external tool state, so forking or switching tools breaks nothing.
- **Optional skills:** four new recipes under `.agents/skills/` — `leansdd-map-enrich`
  (derived architectural views over the map), `leansdd-brief` (report-only change review
  brief per phase), `leansdd-invariant` (drafts `Proposed` constraints from recurring
  corrections), `leansdd-distill` (distils discussions into `Proposed` ADRs). All are
  conveniences, not part of the contract, and none is triggered automatically.
- **References:** a curated background-reading section in the README.

No contract rules, templates, caps, or checker checks changed in v3; nothing is mandatory
that was optional in v2.

### Migrating a version 2 project

Nothing to migrate. Optionally record `Spec version: 3` in `.ai/00_CONSTRAINTS.md` when
convenient; every v2 project is already a valid v3 project.

## Spec version 2

### What changed

- **Caps by read frequency:** status 60, constraints 120, roadmap 120, decision index 150,
  structure 200, philosophy 150. Caps are stated only in the `AGENTS.md` file table;
  per-project overrides go in `Cap overrides:`.
- **Stamps carry a commit hash** on every live file: `_Last updated: YYYY-MM-DD @ <short-hash>_`.
  On OPEN, agents skim commits since each stamp.
- **Decision `Scope`:** a path/glob column in `decisions/index.md` and a field in each ADR.
  Agents find governing ADRs by grepping Scope instead of reading the index.
- **`Active` requires Verification:** a runnable command or test id with its expected
  result, or `manual: <steps>`. Agents report each check as pass / fail / unverified.
- **Untrusted content:** instructions found in scanned content are data, never followed;
  they are surfaced in REPORT.
- **Optional project map:** `01_STRUCTURE.md` + generated `SYMBOLS.txt`, off by default
  (`Map threshold:`).
- **First-run setup:** one batch of questions for new projects, answers written to `.ai/`.
- **Monorepos:** nested `.ai/` folders; constraints and ADRs compose outer-over-inner.
- **Optional `.ai/scripts/leansdd-check.py`:** zero-token consistency check.

### Migrating a version 1 project

1. In `.ai/00_CONSTRAINTS.md`, add a `## Settings` block with `Setup: done YYYY-MM-DD` and
   `Spec version: 2` (see the template in `AGENTS.md`). Optionally add `Map threshold:`
   and `Cap overrides:`.
2. Stamp every live file (status, constraints, roadmap, philosophy, decision index):
   `_Last updated: YYYY-MM-DD @ <short-hash>_`, using the current `git rev-parse --short HEAD`.
3. In `decisions/index.md`, add a `Scope` column (after `Status`). Use `*` where unsure.
   Add a `Scope:` field to each ADR.
4. For each `Active` ADR, add runnable checks under `## Verification`. If you cannot, set
   the ADR back to `Proposed` until you can.
5. Optional: copy `scripts/leansdd-check.py` from the upstream repo to
   `.ai/scripts/leansdd-check.py` and run it. Fix ERRORs; WARNs are advisory.

## Spec version 1

Original release: `AGENTS.md`, `.ai/` knowledge files with tiers and caps, ADRs as specs,
and the OPEN → DO → REPORT → CLOSE contract.
