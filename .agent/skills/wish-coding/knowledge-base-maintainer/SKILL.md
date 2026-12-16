---
name: knowledge-base-maintainer
description: Maintain an existing prompt knowledge base through evidence-backed incremental updates.
---

# Knowledge Base Maintainer

> **Paradigm — Wish Coding (许愿式编程)**: The wish-fulfillment resource library decays over time; this skill keeps it accurate so future wishes draw on current, verified sources.

## Purpose

Keep a living prompt and agent resource library accurate over time: re-check sources, accept only evidence-supported changes, preserve identifiers, and record every update.

## When to use

Use for recurring updates, stale-link checks, version changes, and weekly collection reports.

Use it when:

- running a scheduled or requested update cycle;
- checking whether a source moved, changed, or disappeared;
- updating metadata after a new release;
- repairing broken links or indexes.

Do not use to design a new library layout (`prompt-library-curator`) or to verify a single unknown source for the first time (`prompt-researcher` plus `prompt-quality-auditor`).

## Inputs

Existing library, update window, source list, and current cutoff date.

Also: the schema and ID policy, the changelog, and the export formats in use.

## Workflow

1. Read current indexes, records, and changelog.
2. Check original sources for new releases or meaningful changes.
3. Compare versions, dates, licenses, and content.
4. Deduplicate against canonical IDs.
5. Update only evidence-supported fields.
6. Preserve history and add changelog entries.
7. Validate all indexes and exports.

### Detail

- **Read first** — know what the library currently claims before changing it. Note the schema version and ID pattern.
- **Check sources** — revisit the canonical URL, not the stored copy. Record retrieval date and outcome even when nothing changed.
- **Compare** — separate publication date, update date, and your retrieval date. A newer page does not always mean a newer resource version.
- **Deduplicate** — search by canonical URL, normalized title, and lineage before adding.
- **Update narrowly** — change only fields supported by fresh evidence; keep old values where history is supported.
- **Log** — every add, change, removal, and unresolved check goes in the changelog.
- **Validate** — parse schema, resolve links, confirm counts and uniqueness.

## Output

New/changed/removed resource list, changelog, refreshed indexes, and weekly report.

```
Cutoff:
Sources checked:
Unchanged:
Changed: <IDs and fields>
Added: <IDs>
Removed / unavailable: <IDs and reason>
Validation: <checks and results>
```

## Quality gates

Never treat retrieval time as publication date; preserve stable IDs.

Additional gates:

- [ ] Every changed field cites the source that supports it.
- [ ] No ID was reused or renumbered.
- [ ] Exports regenerate from canonical records.
- [ ] Unavailable sources are marked with the last verified date.

## Failure modes

| Failure | Response |
|---|---|
| Source unreachable | Record attempt and date; leave last verified state |
| Conflicting evidence | Preserve both; mark for review |
| Duplicate discovered | Merge as alias; do not delete silently |
| Export drift | Rebuild from canonical records |
| Schema change | Migrate deliberately, with changelog entry |

## Safety

Do not silently delete records or change license metadata without evidence.

## Complete skill directory

This skill includes supporting material. Read this `SKILL.md` and the complete supporting file [references/incremental-maintenance.md](references/incremental-maintenance.md) before applying the workflow. When additional files are added, enumerate and read the relevant files in this entire skill directory; do not assume this entry point is sufficient.
