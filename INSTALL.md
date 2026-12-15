# Installation and Adoption

## Safe installation

1. Back up or commit the target repository's current state.
2. Inspect existing root and nested instructions before copying anything.
3. Compare toolkit files with existing project conventions.
4. Merge rules deliberately; do not overwrite user-authored instructions or skills.
5. Add `AGENTS.md` only if no suitable canonical shared instruction file exists.
6. Add vendor adapters only for tools actually used by the team.
7. Copy or adapt only relevant skills and prompts.
8. Create project-specific skills based on actual architecture and workflows.

## What to copy, and what to rewrite

| Artifact | Copy as-is? | Why |
|---|---|---|
| `AGENTS.md` | Adapt, do not copy blindly | Rules must match the project's real stack and conventions |
| Vendor adapters | Copy only for tools in use | Unused adapters add noise and drift risk |
| Generic skills from `.agent/skills/` | Copy selectively, then verify | Their commands and paths must be checked against the target project |
| Project-specific skills | Never copy from another project | They encode another project's facts |
| `prompts/` | Copy selectively | Prompts are task instructions; pick the relevant ones |
| `schemas/`, `templates/` | Copy if you maintain records | Safe, but adjust to local conventions |
| `MANIFEST.json` | Regenerate for the target | It describes this kit, not the adopting project |

## Installation steps in detail

### 1. Prepare

- Commit or stash local work. Record the current commit in your notes.
- List existing instruction files: `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.cursor/rules/`, `.github/`, and any hidden agent directories.
- Note what commands the project actually uses for build, test, and lint.

### 2. Merge the canonical contract

- If the project has no shared contract, add an adapted `AGENTS.md`.
- If it has one, diff the two and import only missing safeguards.
- If it has several conflicting contracts, prefer the one maintained by the project's maintainers and note the rest as deprecated candidates; do not delete them without authorization.

### 3. Add thin adapters

Add an adapter only for tools the team uses. Keep it to: canonical pointer, discovery notes, and any tool-specific behavior. Do not duplicate the whole contract.

### 4. Select skills

- Copy only skills that match a recurring workflow.
- Read each skill directory completely.
- Replace generic statements with verified paths, commands, and contracts from the target project.
- Delete copied facts that do not apply; do not leave plausible-sounding but unsupported claims.

### 5. Validate

- Markdown links resolve.
- JSON files parse.
- Frontmatter has `name` and `description`.
- Commands quoted in skills exist in build configuration or scripts.
- No instruction conflicts remain unresolved.
- The active tool actually discovers the files you placed.

## Skill installation

Copy the relevant skill directory to `.agent/skills/<skill-name>/`. Preserve its internal structure. Read `SKILL.md` and every supporting file before using it. For a project-specific skill, replace generic guidance with verified repository paths, commands, interfaces, and tests; do not leave unsupported claims.

Copying checklist:

- [ ] Directory name is lowercase kebab-case.
- [ ] `SKILL.md` frontmatter is valid.
- [ ] Every supporting file is linked from the entry point.
- [ ] All relative links still resolve after the move.
- [ ] Any command quoted in the skill was verified in the target project.
- [ ] No secrets, personal data, or private endpoints were copied.
- [ ] The skill does not contradict the project's root instructions.

## Validation

Check Markdown links, frontmatter, JSON schemas, path casing, instruction conflicts, and tool-specific discovery behavior. Confirm the active agent product/version recognizes the intended configuration. Do not assume a file is loaded merely because it exists.

## Updating

Compare versions and changelog entries. Preserve local modifications. Update supporting references and the skill entry point together. Re-run link and consistency checks after changes.

Update practice:

1. Record the old and new version or commit.
2. Diff the toolkit change set before applying.
3. Re-read every affected skill directory.
4. Apply changes file by file; keep local adaptations.
5. Re-run validation and record results.
6. Note any behavior change for users of the instructions.

## Uninstall

- Remove only files this installation added.
- Restore any instructions you replaced, if the project depends on them.
- Keep a record of removed skills so their knowledge can be recreated deliberately.
- Do not delete user-authored content that referenced the installed files without checking those references.
