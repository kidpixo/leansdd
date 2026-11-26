---
name: semantic-commit-group
description: Commit modified files locally (never push) in logical groups using semantic or Conventional Commits messages, optionally asking whether to match repo commit logic or strict Conventional Commits. Pairs with the semantic-changelog skill, which drafts CHANGELOG entries from the commits this skill creates.
---

# Semantic Commit Grouping

Commit changes locally in logical groups using semantic commit messages. Never push.

The unit of work is the **group**: a set of hunks and files belonging to one
concern, committed atomically with a message a changelog can be built from.

## Mechanical Actions (Commands)

* Inspect: `git status`, `git diff`, `git log -n 10 --oneline`
* Stage per group: `git add -p <paths>` or `git add <paths>`
* Commit: `git commit -m "<type>(<scope>): <summary>"` (add `-m "<body>"` when needed)
* Verify: `git status`, `git log -n <count> --oneline`
* Never run `git push` unless explicitly requested in a separate instruction.

## Thinking Steps (Judgment)

1. **Convention check:** Compare `git log` to Conventional Commits v1.0.0
   (`feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `style`, `perf`,
   `build`, `ci`) and standard semantic types. If the repo's established
   history differs (custom types such as `improvement` or `bugfix`) or the
   user asks, briefly ask whether to follow repo commit logic or strict
   Conventional Commits; otherwise proceed. If the repo history is empty or
   uniform, proceed directly with that convention.
2. **Logical grouping:** Group changes by single concern or feature across
   files and diffs. Use hunk staging when one file contains unrelated edits.
   Formatting, docs, and tooling changes get their own commits, never ride
   along with feature logic.
3. **Message authoring:** Write concise present-tense summaries with optional
   scope. Include a body for key context and a `BREAKING CHANGE:` note (in
   body or footer — the semantic-changelog skill keys on it) for breaking
   changes. Apply the co-author/trailer convention the environment or repo
   requires.
4. **Safety check:** Keep commits local so the user can review before
   pushing, and keep each commit single-purpose. Show the resulting
   `git log` so the user can approve, amend, or squash.

## Pairing

This skill's output is `semantic-changelog`'s input: the grouped, typed
commits are what makes a curated CHANGELOG draftable. Run
`semantic-changelog` afterwards only when the user asks for it.
