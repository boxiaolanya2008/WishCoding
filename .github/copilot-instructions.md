# Copilot Repository Instructions

The canonical cross-agent rules are in [`../AGENTS.md`](../AGENTS.md). Read and follow them, together with any path-specific instructions applicable to the files being changed.

Before implementation, inspect the repository architecture, conventions, build/test configuration, existing changes, and relevant call sites. Do not assume `.agent/skills/` is automatically discovered by every Copilot client. If a skill is applicable, read its `SKILL.md` and all relevant supporting files in its directory. Preserve user work, avoid unrelated edits, verify changes with available checks, and report only checks actually executed.

## Scope

These instructions apply to the whole repository and to every Copilot surface that reads this file: chat, inline suggestions, code review, and agent modes. Where a path-scoped instruction file adds a narrower rule for a directory, apply both.

## Context to gather before suggesting changes

- The instruction files that govern the affected paths.
- The project's manifests, build scripts, and test commands.
- Existing patterns in the same module: naming, error handling, logging, tests.
- Any working-tree changes, so suggestions do not conflict with in-progress work.

## Skill usage

- A skill is a complete directory. Read `SKILL.md` and every relevant supporting file, including references and checklists.
- Do not stop at the entry point when more files exist.
- Inspect any script before recommending that it run.
- Do not present a skill's generic guidance as if it were verified project fact until you have checked the relevant files.

## Quality expectations for suggestions

- Minimal, reviewable diffs consistent with existing style.
- Tests or explicit verification steps for behavior changes.
- No fabricated APIs, commands, or test results.
- No secrets, credentials, private URLs, or personal data in code, comments, or examples.
- Unknowns stated plainly rather than filled with plausible guesses.

## Reporting

For each change, state what it does, which files it touches, how it was verified, and what remains unverified. If a check could not run, say why.
