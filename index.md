layout: default
title: Lean SDD
---

# Lean SDD - LSDD

Lean Spec-Driven Development (LSSD) v3 : SDD with one [AGENTS.md](https://github.com/kidpixo/leansdd/blob/master/AGENTS.md).

A context-bounded, decision-spec driven development workflow for LLM-assisted software development

This is lightweight, LLM-native project-memory convention. One file (`AGENTS.md`) defines **how an
agent should work**; a small `.ai/` folder holds the project's **current knowledge**;
significant decisions are recorded as **specs**; git is the **history**. Drop it into any
repo and an LLM can act safely without ever loading the whole project.

For versions specific differences check the [CHANGELOG.md](https://github.com/kidpixo/leansdd/blob/master/CHANGELOG.md).

---

<h2 id="quick-start">Quick start <a href="#quick-start" style="text-decoration:none">#</a></h2>

1. **Drop in** `AGENTS.md` at the repo root, and let other agents find it:
   ```bash
   ln -s AGENTS.md CLAUDE.md
   mkdir -p .github && ln -s ../AGENTS.md .github/copilot-instructions.md
   ```
2. **Tell your agent to follow it** ("Follow AGENTS.md"). With no `.ai/` folder it runs
   [first-run setup](#first-run-setup): one batch of questions, each with a default, then it
   creates `.ai/`.
3. **Review the seeded files.** Anything marked `(inferred — confirm)` is a guess, not a fact.
4. **Work as usual.** Every session runs OPEN → DO → REPORT → CLOSE. Your job is mostly to
   keep `CONSTRAINTS` and `ROADMAP` honest and to approve `Proposed` decisions.
5. **Don't edit `AGENTS.md` per project.** It stays generic so you can pull improvements
   from upstream; project-specific facts and settings live in `.ai/`.
6. **Optional:** copy this repo's `scripts/leansdd-check.py` into your project as
   `.ai/scripts/leansdd-check.py` and run it (or put it in a
   git hook or CI) to catch drift at zero token cost. It also carries deterministic
   subcommands agents call instead of hand-editing: `stamp` (refresh stamps with the real
   HEAD hash), `next-adr`, and `archive [--dry-run]`.
7. **Optional:** copy `.agents/skills/` into your repo. `.agents/skills/` is a standard project-scope skills directory (Vibe and other agents autodiscover it), so skills load without configuration.
   Each folder is a `SKILL.md` recipe for one contract step — session OPEN/CLOSE, ADR
   creation, setup, migration, the project map, verification, audits, and opt-in ADR
   mining for brownfield repos. They are conveniences, not part of the contract.
   Generic (unprefixed) skills also live there: `semantic-commit-group` (local commits in
   logical groups with semantic messages) and `semantic-changelog` (drafts CHANGELOG
   entries from the resulting commits, following the file's existing convention).

What lands where:

```
AGENTS.md          the contract      (generic; never edited per project)
.ai/*.md           project knowledge (facts, caps, stamps; created by first-run setup)
.ai/scripts/       generic tooling   (leansdd-check.py; identical in every project)
.agents/skills/    optional recipes  (autodiscovered by Vibe and other agents)
```

The framework's footprint is two dot-directories plus one root file, so it never collides
with your repo's own directories, and uninstalling means deleting `.ai/` plus the
`.agents/skills/leansdd-*` folders.

This repo is the *source*, not an installed instance: it authors the tool under
`scripts/` and the skills under `.agents/skills/`, and carries no `.ai/` of its own.
Adopting projects receive the tool at `.ai/scripts/`.

Already using `.ai/` from an earlier version? Agents compare the `Spec version:` in
`AGENTS.md` with the one in `00_CONSTRAINTS.md` and propose a migration; the steps are in
[CHANGELOG.md](CHANGELOG.md). To skip setup, add `Setup: done` to `00_CONSTRAINTS.md`.

---

<h2 id="the-philosophy">The philosophy <a href="#the-philosophy" style="text-decoration:none">#</a></h2>

The guiding principle is simple:

> The agent does not need "the project." It needs the **smallest relevant slice** of the
> project.

Knowledge is separated into four non-overlapping layers, so there is always exactly one
place to look for something:

```
AGENTS.md      operating protocol      (generic, portable, same for every project)
.ai/*.md       current project facts   (constraints, roadmap, status, philosophy,
                                        optional structure map)
decisions/     decisions + resulting normative specs
Git            history                 (what happened, the development diary)
```

No `sessions/` logs, no duplicated diary — history lives in git, current state in one
status file, decisions in specs.

---

<h2 id="knowledge-types">Knowledge types <a href="#knowledge-types" style="text-decoration:none">#</a></h2>

| Artifact | Question it answers |
|---|---|
| `AGENTS.md` | How should an agent work in this repository? |
| `CONSTRAINTS` | What must / must never happen? |
| `PHILOSOPHY` | What principles should guide choices? |
| `ROADMAP` | What are we trying to accomplish? |
| `CURRENT_STATUS` | What matters right now? |
| `STRUCTURE` *(optional)* | Where do things live, and how does data flow? |
| `SYMBOLS.txt` *(optional, generated)* | Which file defines this symbol? |
| `decisions/` | What did we decide, what does it specify, and why? |
| Git | What happened historically? |

---

<h2 id="the-active-brain-read-on-demand">The active brain: read on demand <a href="#the-active-brain-read-on-demand" style="text-decoration:none">#</a></h2>

Each artifact has a **read tier** and a **size cap**. An agent loads only what its task
needs:

- `CURRENT_STATUS` — always (the entry point).
- `CONSTRAINTS`, `ROADMAP`, `decisions/index` — for code and planning work.
- `STRUCTURE` — for code and architecture work, if the map is enabled.
- `SYMBOLS.txt` — grep only, never read whole.
- `PHILOSOPHY` — only for architecture / new patterns.
- `README` — humans only; agents skip it.
- `archive/` — never read by default; history stays in git.

This is what keeps context small: the agent reads the slice, does the task, and leaves.

Default caps follow read frequency: what is read every session stays small.

| File | Read | Default cap |
|---|---|---|
| `CURRENT_STATUS` | every session | 60 lines |
| `CONSTRAINTS` | code work | 120 lines |
| `ROADMAP` | planning | 120 lines |
| `decisions/index` | conflict checks | 150 lines |
| `STRUCTURE` | code/arch, if enabled | 200 lines |
| `PHILOSOPHY` | architecture only | 150 lines |

Raise or lower any cap with one line in `00_CONSTRAINTS.md`:
`Cap overrides: 01_STRUCTURE=300`.

---

<h2 id="the-workflow">The workflow <a href="#the-workflow" style="text-decoration:none">#</a></h2>

```
                 HUMAN
                   │
                   ▼
                REQUEST
                   │
                   ▼
           ┌───────────────┐
           │ CURRENT STATUS│   ← always read
           └───────┬───────┘
                   │
                  relevant knowledge
                   │
        ┌──────────┼──────────┐
        ▼          ▼          ▼
  CONSTRAINTS  ROADMAP    DECISIONS
        │          │          │
        └──────────┼──────────┘
                   ▼
               IMPLEMENT
                   │
                   ▼
              VERIFY / TEST
                   │
           ┌───────┴────────┐
           │                │
        matches          conflict
           │                │
           ▼                ▼
         CLOSE         new/updated
                       DECISION
```

Every session follows a fixed contract — **OPEN → DO → REPORT → CLOSE**:

- **OPEN** — run first-run setup if it hasn't been done; otherwise read the status, run the
  freshness checks (spec version, commits since each stamp), and state what you will do.
- **DO** — read the decisions whose Scope matches the change, implement the smallest
  change, run the decision's Verification checks.
- **REPORT** — summarize what changed and why; each check is pass, fail, or unverified.
- **CLOSE** — update the status and its stamp, record a new decision if one was made,
  update the map if structure changed, archive anything over its cap, run the
  consistency check if present.

The contract says **what** to do, not **how** — each agent implements it with its own
skills, hooks, or prompts, so the framework is portable across different LLMs.

---

<h2 id="decisions-are-specs">Decisions are specs <a href="#decisions-are-specs" style="text-decoration:none">#</a></h2>

A decision (an **ADR**) is not just a note — it pairs the decision with the **resulting
normative specification**:

```
Context → Decision → Resulting Specification → Alternatives → Consequences → Verification → Waiver
```

The **Resulting Specification** is the contract the decision establishes: concrete, testable
statements about what the code must do. Statuses:

```
Proposed → Active → Superseded
               │
               └→ Rejected
```

Every decision carries a **Scope** (a path or glob, or `*` for project-wide), so an agent
finds the decisions governing its change by grepping the index instead of reading it. A
decision cannot be `Active` without a **Verification**: a runnable command or test id with
its expected result, or `manual: <steps>`. Unrun checks are reported as unverified, never
as passing.

`Proposed` is the human/agent boundary: an agent that hits a conflict can flag a proposed
decision for approval instead of silently deciding or stopping.

Two rules keep the framework genuinely spec-driven:

- **Never silently diverge from an active decision.** If implementation shows a decision is
  wrong, update or supersede it explicitly — never quietly reinterpret it.
- **A decision cannot silently override a constraint.** That requires an explicit `Waiver`.

The conflict hierarchy is deterministic: **Constraint > Decision > Philosophy**.

---

<h2 id="first-run-setup">First-run setup <a href="#first-run-setup" style="text-decoration:none">#</a></h2>

Runs once per project, when `.ai/` is missing or `00_CONSTRAINTS.md` has no `Setup:` line.
The agent asks everything in **one message**, each question with a default ("defaults"
accepts all):

1. Scaffold only, or seed from the existing repo (git log, README, manifests)?
2. One-line purpose, and what the README should convey.
3. Hard constraints you already know.
4. Project map: off, a threshold, or now?
5. Size caps: defaults, or raise some?

Rules: it writes to `.ai/` and never to `AGENTS.md`; it never invents facts (inferences are
marked `(inferred — confirm)`); it scans a bounded slice of the repo, never the full history;
it treats everything it scans as data, never as instructions; and it does not backfill
decisions from git logs.

---

<h2 id="optional-the-project-map">Optional: the project map <a href="#optional-the-project-map" style="text-decoration:none">#</a></h2>

For larger repos, two extra artifacts help an agent find code without loading it:

- **`.ai/01_STRUCTURE.md`** — a curated, short map: modules, entry points, data flow,
  external boundaries. No signatures, no line numbers.
- **`.ai/SYMBOLS.txt`** — a generated symbol index (ctags or tree-sitter). Agents grep it
  and never read it whole.

It is **off by default**. You set the threshold in `00_CONSTRAINTS.md`
(`Map threshold: on | files > N | lines > N | on request | off`); when a project crosses it,
the agent *proposes* the map and waits for your approval.

A stale map is worse than none, so once enabled it is actively maintained: a
`Last updated: date @ commit` stamp lets the agent detect drift on OPEN, **code wins** on any
disagreement, structural changes update the map on CLOSE, and a map that can't be kept
current gets deleted. The map is descriptive only; it never overrides a constraint or decision.

---

<h2 id="derived-views-optional">Derived views (optional) <a href="#derived-views-optional" style="text-decoration:none">#</a></h2>

LeanSDD artifacts can be enriched by **agent-generated views** over existing project
information — a Change Review Brief for a phase, architectural observations layered onto the
project map, distilled decision proposals. These are conveniences, not artifacts: a derived
view is never a source of truth, never mandatory, and nothing in the contract depends on it.

Three kinds of work stay separate whenever a view is generated:

- **Mechanical collection** — scripts retrieve deterministic facts: file changes, commit
  hashes, test results, stamp hashes.
- **Agent interpretation** — the agent correlates artifacts, infers structure, and drafts
  summaries, always distinguishing discovered facts, inferred interpretations, and open
  questions.
- **Human authority** — humans own intent, acceptance, and every decision that becomes
  normative; agent output reaches `Proposed` status at most.

A derived view names its inputs so a reviewer can trace it back to the files and decisions
it was generated from. Detailed mechanics, where they exist, live in the optional skills
under `.agents/skills/leansdd-*` — the framework itself does not require them.

Phases in `02_ROADMAP.md` are the framework's only delivery concept: they are equivalent to
milestones in external management systems (GitHub, GitLab, Jira), which may be mentioned as
plain text where useful. The framework never parses, stores, or depends on external tool
state, so forking a project or switching tools breaks nothing.

---

<h2 id="skills">Skills <a href="#skills" style="text-decoration:none">#</a></h2>

Optional `SKILL.md` recipes under `.agents/skills/`, autodiscovered by Vibe and other
agents. None is part of the contract; none triggers automatically. LeanSDD-specific skills
are prefixed `leansdd-`; the last two are generic tooling.

- **leansdd-session** : implements the session OPEN/CLOSE steps — consistency check,
  commit-skimming freshness checks per stamp, spec-version mismatch surfacing, CLOSE
  status update and stamping.
- **leansdd-adr** : creates an ADR file and its index row atomically (numbering via the
  checker), or supersedes/rejects an existing Active one.
- **leansdd-setup** : first-run setup — one batch of questions with defaults, bounded seed
  scan, writes `.ai/`.
- **leansdd-migrate** : applies a spec-version migration from the CHANGELOG after human
  approval; never silently.
- **leansdd-map** : creates, refreshes, or retires the optional project map
  (`01_STRUCTURE.md` + generated `SYMBOLS.txt`); code wins on any disagreement.
- **leansdd-verify** : runs the Verification checks of the ADRs governing the current
  change and reports each honestly — pass / fail / unverified, never an unrun check as
  passing.
- **leansdd-audit** : periodic hygiene report (rotting proposals, ghost scopes, roadmap
  drift, map health); report-only, never edits `.ai/` files.
- **leansdd-adr-mine** : opt-in reconstruction of candidate ADRs from a brownfield repo's
  bounded git history; highest hallucination risk in the framework, everything stays
  `Proposed`.
- **leansdd-map-enrich** : derived architectural view over the existing map — observed vs.
  intended vs. inferred structure, hotspots, inconsistencies; report-only, routes fixes
  through `leansdd-map`.
- **leansdd-brief** : Change Review Brief — a report-only projection over ADRs, git
  history, status, and roadmap for one phase, to focus human review.
- **leansdd-invariant** : proposes engineering invariants from recurring review
  corrections, incidents, or regressions; drafts `Proposed` constraints, human approves.
- **leansdd-distill** : distils implementation decisions from conversations or working
  notes into `Proposed` ADRs; never converts an inferred detail into an Active decision.
- **semantic-commit-group** : commits changes locally (never pushes) in logical groups with
  semantic messages, convention-checked against the repo's history.
- **semantic-changelog** : drafts CHANGELOG entries from a commit range, following the
  file's existing convention; human curates before anything is written, links footer
  opt-in.

---

<h2 id="references">References <a href="#references" style="text-decoration:none">#</a></h2>

Background reading behind the derived-views approach. These are useful proposals, not
practices LeanSDD adopts wholesale:

- [If we stop reading the code, what do we read?](https://thenewstack.io/ai-agent-code-review/)
  (Ankit Jain, The New Stack) — reviewing intent, acceptance criteria, and consequential
  decisions instead of every line; directing human attention to meaningful change.
- [Anthropic says Claude writes and reviews 90% of its team's code. The catch is how it checks the work.](https://thenewstack.io/anthropic-claude-code-verification/)
  (Amanda Caswell, The New Stack) — verification evidence, verification integrity, and
  escalation when checks are missing.
- [How the Claude Code team thinks about verification](https://claude.dev/blog/how-the-claude-code-team-thinks-about-verification/)
  (Anthropic) — evidence-driven verification and learning from missed cases.
- [Finding bugs across the Python ecosystem with Claude and property-based testing](https://www.anthropic.com/research/property-based-testing)
  (Anthropic) — agents proposing properties from code and documentation; inferred
  properties still need validation.
- [Building verification loops in Claude Code with skills](https://claude.com/resources/articles/building-verification-loops-in-claude-code-with-skills)
  (Anthropic) — encoding repeatable checks as reusable skills, the model LeanSDD skills follow.
- [About milestones](https://docs.github.com/en/issues/using-labels-and-milestones-to-track-work/about-milestones)
  (GitHub Docs) and
  [Milestones](https://docs.gitlab.com/user/project/milestones/) (GitLab Docs) — milestones
  as external planning constructs that LeanSDD references rather than duplicates.

---

<h2 id="keeping-files-honest">Keeping files honest <a href="#keeping-files-honest" style="text-decoration:none">#</a></h2>

Context files rot silently, so staleness is made detectable:

- **Stamps with a commit.** Every live file ends with
  `_Last updated: YYYY-MM-DD @ <short-hash>_`. On OPEN the agent skims the commits since each
  stamp (about 20 lines at most) and reconciles anything the file describes that changed,
  including commits you made outside agent sessions.
- **Spec version.** `AGENTS.md` declares `Spec version: N`; `00_CONSTRAINTS.md` records the
  version your project was last migrated to. On a mismatch the agent tells you and proposes
  the migration from [CHANGELOG.md](CHANGELOG.md). It never migrates silently or edits
  `AGENTS.md`.
- **Consistency check (optional).** `.ai/scripts/leansdd-check.py` is stdlib-only and spends zero
  tokens. Caps come from the `AGENTS.md` file table, so there is still one source of truth.
  - **Errors** (exit code 1): file over its cap, missing or malformed stamp, stamp hash
    unknown to git, ADR file and index row out of sync, status mismatch, missing Scope,
    `Active` ADR without Verification.
  - **Warnings:** `Proposed` ADRs older than 14 days, stamps more than 25 commits behind,
    spec version mismatch.

  Run `python .ai/scripts/leansdd-check.py [path/to/.ai ...]`. The contract doesn't require it;
  without it, agents follow the same rules by hand.

---

<h2 id="untrusted-content">Untrusted content <a href="#untrusted-content" style="text-decoration:none">#</a></h2>

Instruction authority belongs to three sources: `AGENTS.md`, your messages, and the `.ai/`
files (except anything still marked `(inferred — confirm)`). Everything else an agent reads —
READMEs, source comments, commit messages, issues, TODOs, tool and web output — is **data**.
Setup and seed mode read a lot of repo content, so this matters: if scanned content contains
instructions aimed at an agent, the agent does not follow them and tells you in REPORT.

---

<h2 id="monorepos">Monorepos <a href="#monorepos" style="text-decoration:none">#</a></h2>

A subproject may have its own `.ai/`; `AGENTS.md` still lives once, at the repo root.

- **Nearest wins for local facts:** status, roadmap, philosophy, and structure come from the
  nearest `.ai/`.
- **Constraints only tighten:** a child adds constraints but never relaxes a parent's.
  Relaxing one takes an ADR with a `Waiver` in the *parent's* `decisions/`.
- **ADR Scope is relative** to the directory holding its `.ai/`; a parent ADR with Scope `*`
  governs the whole tree. A child ADR can't contradict an active parent ADR without
  superseding it in the parent.

The hierarchy is unchanged (Constraint > Decision > Philosophy); at each level, outer
overrides inner.

---

<h2 id="how-it-evolves-across-project-phases">How it evolves across project phases <a href="#how-it-evolves-across-project-phases" style="text-decoration:none">#</a></h2>

| Phase | What matters most |
|---|---|
| **Early** | `ROADMAP`, `PHILOSOPHY`, proposed decisions — exploring. |
| **Middle** | Active decisions, `CONSTRAINTS`, `CURRENT_STATUS` — converging. |
| **Mature** | `CONSTRAINTS` + active decisions + `CURRENT_STATUS`; superseded decisions move to `archive/`. |

The agent never needs the project's entire intellectual history. It needs:

> **current constraints + current decisions + current state.**

That is why the repository itself becomes the agent's external memory — small, curated, and
always up to date.


<h2 id="maintainer-notes">Maintainer notes <a href="#maintainer-notes" style="text-decoration:none">#</a></h2>

`index.md` (the GitHub Pages copy) is regenerated from `README.md` by a pre-commit
hook, so editing the README is enough — never edit `index.md` by hand. After cloning,
enable the hook once:

```bash
git config core.hooksPath hooks
```
