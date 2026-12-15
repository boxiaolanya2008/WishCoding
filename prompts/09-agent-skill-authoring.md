# Project-Specific Agent Skill Authoring

> **Paradigm — Wish Coding (许愿式编程)**: Skills encode how a repository turns wishes into verified changes; well-authored skills make wish fulfillment reliable and repeatable.

## Objective

Create durable, repository-grounded skills that help future developers and LLM agents understand and safely operate a project.

A skill is valuable when it prevents a specific, predictable mistake. If you cannot name the mistake it prevents, the skill is probably generic filler.

## Discover before authoring

Inspect repository instructions, architecture, build/test scripts, source modules, API contracts, data models, CI, deployment configuration, and existing skills. Determine which knowledge is recurring, non-obvious, and useful enough to preserve.

Discovery questions:

- What do contributors repeatedly ask or get wrong?
- Which paths are authoritative for configuration, schemas, and contracts?
- Which commands are used, and where are they defined?
- What breaks when someone edits this area carelessly?
- What must not be changed without maintainer approval?

## Directory contract

Create each skill at `.agent/skills/<skill-name>/`, using lowercase kebab-case. `SKILL.md` is mandatory. Supporting files are encouraged whenever the skill requires detailed reference material, procedures, schemas, checklists, or policies.

Suggested layout:

- `SKILL.md`: metadata, triggers, workflow, links, boundaries
- `references/`: architecture, APIs, domain concepts, authoritative paths
- `checklists/`: repeatable review, release, migration, or validation steps
- `schemas/`: machine-readable contracts
- `policies/`: security, compatibility, contribution, or operational constraints
- `scripts/`: only useful, safe, maintainable automation grounded in project tooling

Keep the tree shallow. A file that nobody links is unnecessarily hard to find and is likely to be skipped.

## Required SKILL.md content

- valid frontmatter: `name`, `description`
- when to use / when not to use
- required context and inputs
- project-specific concepts and source-of-truth paths
- ordered workflow with decision points
- verified commands and prerequisites
- interfaces and dependency boundaries
- testing and validation
- common failures and recovery
- security, privacy, and approval boundaries
- completion criteria
- links to every supporting file

### Frontmatter

```yaml
---
name: lowercase-kebab-name
description: One sentence on what the skill does and when it applies.
---
```

The description is the trigger surface. Write it for the reader deciding whether to open the skill, not for search engines.

### Workflow quality

A workflow is usable when each step names the file, command, or decision involved. "Review the code" is not a step; "trace the handler in `src/api/handlers/…` to its service call" is.

## Supporting-file rules

The skill is the complete directory. Every file in it must have a clear purpose and be linked or explained by `SKILL.md`. Future agents must enumerate and read the entire relevant skill directory, including nested references, before using it. Do not assume reading only `SKILL.md` is sufficient. Avoid orphaned files and circular references.

Link style:

- Relative links from `SKILL.md` that resolve inside the skill directory, such as `references/contract-review.md`.
- Each support file starts with a title and a one-line purpose.
- No file depends on context only present in `SKILL.md`.

## Quality and safety

Do not fabricate project facts, commands, dependencies, tests, architecture, or API behavior. Do not copy large root instructions into each skill. Do not add synthetic demo records or fake implementation examples. Never include credentials, personal data, private endpoints, or unsafe automation.

Additional rules:

- Quote exact paths and command names; do not paraphrase them.
- Mark assumptions explicitly.
- Prefer linking to canonical docs over restating volatile details.
- Keep scripts conservative: read-only by default; destructive operations require explicit approval.

## Validation

Check metadata, directory naming, links, completeness, duplication, consistency with source code, and whether commands are verified. Prefer a small set of comprehensive skills over many generic skills.

Checklist:

- [ ] Directory name matches `name` in frontmatter.
- [ ] Description states the trigger clearly.
- [ ] Every linked file exists and is relevant.
- [ ] Every command is traceable to project configuration.
- [ ] Paths quoted in the skill exist at the time of authoring.
- [ ] No contradiction with root or nested instructions.
- [ ] No duplicated policy blocks.
- [ ] Completion criteria are observable.
