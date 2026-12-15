# Claude Code Project Adapter

Read `AGENTS.md` as the canonical repository contract before work. Also inspect applicable nested instruction files and Claude-specific configuration such as `CLAUDE.local.md`, `.claude/`, and project rules. Apply the full skill-directory reading protocol in `AGENTS.md`: a skill is its entire directory, not only `SKILL.md`. Preserve Claude-specific settings and do not assume this file is the only instruction source.

## Canonical source

- Repository contract: [`AGENTS.md`](AGENTS.md). That file defines authority, reconnaissance, skill semantics, engineering execution, security, and reporting.
- This adapter adds only Claude-specific discovery notes. Where the two differ on safety, the stricter rule applies.

## What to inspect in a Claude-enabled workspace

- `CLAUDE.md` in ancestor directories and below the repository root.
- `CLAUDE.local.md` or equivalent local overrides; these are environment-specific and must not be committed with secrets.
- `.claude/` configuration, including settings, rules, hooks, and any skill directory the environment uses.
- Project-scoped rules and nested instruction files that apply to the paths being changed.

## Skill protocol

1. Locate the skill directory that applies to the task.
2. Read `SKILL.md` completely.
3. Enumerate all files below that directory, including `references/`, `checklists/`, `schemas/`, `scripts/`, `policies/`, and nested instructions.
4. Read every file that contributes to the skill's operational behavior; resolve internal links.
5. Inspect scripts before running them; do not run destructive scripts without authorization.
6. Report any unreadable file and its impact.

Do not treat the skill's entry point as the whole skill, and do not assume every Claude surface loads `.agent/skills/` automatically. Confirm discovery behavior for the exact client and version in use.

## Working rules

- Inspect the repository and working tree before editing; preserve user changes.
- Prefer minimal, coherent diffs that follow local conventions.
- Run the checks that the repository actually defines; never report an unrun check as passed.
- Do not expose secrets, credentials, or private environment data in prompts, logs, or files.
- Obtain explicit approval before destructive, irreversible, or externally visible actions.

## Reporting

State what was read, what changed, which commands actually ran, their results, and what remains unverified. Separate facts from inference.
