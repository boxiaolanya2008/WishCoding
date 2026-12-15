# GitHub Copilot Project Adapter

Use `AGENTS.md` as the shared repository contract where it is available to the active Copilot surface. Also inspect `.github/copilot-instructions.md`, path-specific instruction files, and relevant repository configuration. Skill usage requires reading the skill entry point and its supporting files; do not assume all Copilot clients discover `.agent/skills/` automatically.

## Canonical source

[`AGENTS.md`](AGENTS.md) is authoritative. [` .github/copilot-instructions.md`](.github/copilot-instructions.md) is the GitHub-native entry point and should remain a thin pointer plus Copilot-specific notes.

## Discovery notes

- Repository-wide instructions live in `.github/copilot-instructions.md` where the active Copilot surface supports it.
- Path-scoped instruction files and editor settings may impose additional rules; inspect them for the files being changed.
- Copilot surfaces differ: chat, code completion, review, and agent modes can have different context-loading behavior. Verify the behavior of the exact product and version in use.
- A skill in `.agent/skills/` is readable by any agent that can read files, but automatic activation depends on the product. When unsure, open the skill's directory explicitly.

## Working rules

- Inspect before suggesting or applying changes; do not modify files based on filenames alone.
- Keep suggestions consistent with existing architecture, naming, and test conventions.
- Do not claim a test, build, or scan ran unless it actually ran in the current session.
- Do not embed secrets, tokens, or private endpoints in suggestions, comments, or generated files.
- Prefer small, reviewable changes over broad rewrites.
- Note unverified assumptions explicitly in the response.
