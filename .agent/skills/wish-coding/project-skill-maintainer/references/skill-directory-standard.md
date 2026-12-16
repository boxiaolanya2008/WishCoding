# Skill Directory Standard

Each skill lives at `.agent/skills/<lowercase-kebab-name>/`.

`SKILL.md` is the entry point and must include:

- `name` and `description` frontmatter
- use triggers and non-use conditions
- required inputs/context
- project concepts and authoritative paths
- ordered workflow and decision points
- verified commands and prerequisites
- interfaces, dependencies, and invariants
- tests and validation
- failure modes and recovery
- security, privacy, and approval boundaries
- completion criteria
- links to all supporting files

Supporting files should be added only when they hold useful durable information. Common directories include `references/`, `checklists/`, `schemas/`, `policies/`, and `scripts/`. Explain every file in the entry point. Scripts must be inspected before execution and must not perform unapproved destructive actions.

The full directory is the skill. Consumers must enumerate and read every relevant file, including nested files. A reader that loads only `SKILL.md` has not necessarily loaded the complete skill.

## Directory shape

```
<skill-name>/
├── SKILL.md
├── references/
│   └── <topic>.md
├── checklists/
│   └── <process>.md
├── schemas/
│   └── <thing>.schema.json
├── policies/
│   └── <topic>.md
└── scripts/
    └── <tool>.{sh,ps1,py}
```

Only include directories the skill needs. An empty or unused directory is noise.

## Writing guidelines

- **Trigger first.** The description answers "when should a reader open this?" in one sentence.
- **Be concrete.** Name files, commands, and decisions. "Review carefully" is not instruction.
- **Separate fact from assumption.** Mark assumptions explicitly.
- **Link, do not duplicate.** Point to canonical docs instead of restating volatile content.
- **Keep it current.** A skill that describes an old API is worse than no skill.

## Frontmatter

```yaml
---
name: lowercase-kebab-name
description: One sentence with the trigger and the outcome.
---
```

The name must match the directory name. Keep the description free of marketing language and promises the skill cannot keep.

## Lifecycle

| Stage | Action |
|---|---|
| Draft | Write entry point and only essential support files |
| Review | Validate against the checklist |
| Maintain | Update on code or policy change |
| Deprecate | Mark obsolete with a note; do not silently delete |

## Versioning

Small project skills do not need a version field unless the environment requires one. When behavior changes materially, describe the change in the file or in the project changelog. Never claim a version that was not recorded.
