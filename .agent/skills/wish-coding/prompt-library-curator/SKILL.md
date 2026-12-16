---
name: prompt-library-curator
description: Organize verified prompt resources into a versioned Markdown/CSV/JSON knowledge base.
---

# Prompt Library Curator

> **Paradigm — Wish Coding (许愿式编程)**: A governed library turns scattered prompt resources into a reliable input layer for wish execution.

## Purpose

Turn a set of verified candidate records into a coherent, navigable, machine-readable library that stays consistent as it grows.

## When to use

Use when creating, reorganizing, or expanding a prompt library.

Do not use to research unknown sources (`prompt-researcher`) or to update an existing library incrementally (`knowledge-base-maintainer`); use them together when both activities are needed.

## Inputs

Candidate records, existing library path, taxonomy, stable ID policy, and export formats.

Before creating files, confirm:

- whether a library already exists and what conventions it uses;
- the license and attribution rules for stored content;
- what the exports are used for, so their shape serves a purpose.

## Workflow

1. Inspect existing library and preserve IDs.
2. Normalize metadata and categories.
3. Separate source content, translations, summaries, and adaptations.
4. Create per-resource records and category indexes.
5. Generate master Markdown, CSV, JSON, changelog, and report.
6. Validate IDs, parsing, links, and duplicate references.

### Detail

- **Normalize** — same field names, same date format, same category vocabulary across all records.
- **Separate content types** — original text, translation, summary, and adaptation never share a field.
- **Per-resource record** — one file per resource, named by stable ID, with metadata and links.
- **Indexes** — category indexes and a master index generated from records where possible.
- **Exports** — CSV and JSON derived from the same source of truth so they cannot diverge unnoticed.
- **Changelog and report** — record the collection scope and what remains unverified.

## Output

A structured library with README, INDEX, collection report, CSV, JSON, Sources, categories, and changelog.

## Quality gates

No fabricated fields; unknowns explicit; machine-readable files parse; internal links resolve.

Additional gates:

- [ ] Every record ID is unique and stable.
- [ ] Every record has provenance and retrieval date.
- [ ] Categories contain no placeholder entries.
- [ ] Exports match record counts.

## Failure modes

| Failure | Response |
|---|---|
| Duplicate candidate | Resolve lineage before creating a record |
| Missing metadata | Mark unknown; do not invent |
| Export drift | Regenerate from records |
| Category sprawl | Consolidate; document the taxonomy |

## Safety

Respect copyright and repository licenses. Do not include secrets or private user data.

## Complete skill directory

This skill includes supporting material. Read this `SKILL.md` and the complete supporting file [references/library-governance.md](references/library-governance.md) before applying the workflow. When additional files are added, enumerate and read the relevant files in this entire skill directory; do not assume this entry point is sufficient.
