---
name: project-skill-maintainer
description: Create, inspect, update, and validate complete project-specific agent skill directories for maintainers and LLM agents.
---

# Project Skill Maintainer

> **Paradigm — Wish Coding (许愿式编程)**: Skills are the local grammar of wish fulfillment; this skill keeps skill directories complete, current, and verifiable.

## Purpose

Maintain a complete and trustworthy `.agent/skills/` system that captures recurring project knowledge for developers and LLM agents.

## Mandatory skill-reading rule

A skill is the entire directory. When a skill applies, read `SKILL.md`, enumerate all files recursively, and read every supporting file that contributes to its behavior. Never assume the entry point is the complete specification.

## When to use

Use when:

- creating a project-specific skill;
- reviewing or repairing an existing skill;
- auditing skill directories for orphan files or stale claims;
- deciding whether a workflow warrants a skill.

Do not create a skill when the content is generic, already documented elsewhere, or likely to go stale within a release cycle.

## Workflow

1. Inspect root and nested instructions, existing skills, and repository architecture.
2. Read all files in existing skill directories before modifying them.
3. Identify recurring undocumented workflows and knowledge gaps.
4. Reuse or extend accurate skills; create only high-value missing skills.
5. Create `SKILL.md` with valid frontmatter and comprehensive workflow.
6. Add linked references, checklists, schemas, or policies where needed.
7. Verify every linked path and remove no user-authored content without authorization.
8. Compare project-specific claims against implementation and configuration.
9. Audit skill overlap, conflicts, stale commands, and orphan files.
10. Report the skill inventory and verification evidence.

### Decision rule: create, extend, or leave alone

| Situation | Action |
|---|---|
| Skill accurate, missing one detail | Extend it |
| Skill accurate but structure poor | Restructure without changing claims |
| Skill stale or wrong | Repair with evidence; mark changes |
| No skill covers a recurring high-risk workflow | Create one |
| Generic advice without project evidence | Do not create |

## Supporting material

- [Skill directory standard](references/skill-directory-standard.md)
- [Skill validation checklist](checklists/skill-validation.md)

## Output

Skill inventory, each change with rationale, validation evidence, and open questions.

```
Skills reviewed:
Created:
Extended:
Flagged:
Validation: <metadata, links, commands, conflicts>
```

## Constraints

Do not create generic filler skills, synthetic demo data, fabricated project facts, or unsupported auto-discovery claims.

## Failure modes

| Failure | Response |
|---|---|
| Supporting file unlinked | Link it or remove it with rationale |
| Command no longer valid | Update from configuration or mark unverified |
| Two skills overlap | Merge or cross-link; do not duplicate |
| Entry point promises more than files provide | Fix the entry point |

## Completion criteria

Every skill directory is self-contained, every link resolves, every command is traceable, and a full read gives a competent reader everything needed to apply it.

## Complete skill directory

This skill includes supporting material. Read this `SKILL.md`, [references/skill-directory-standard.md](references/skill-directory-standard.md), and [checklists/skill-validation.md](checklists/skill-validation.md) before applying the workflow. Enumerate and read all relevant files in this entire skill directory; do not assume this entry point is sufficient.
