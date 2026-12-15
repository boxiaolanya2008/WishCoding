# Prompt Knowledge Base Builder

> **Paradigm — Wish Coding (许愿式编程)**: The library built here is the durable memory of the Wish Coding system: verified records that future wish execution can consult.

## Goal

Build a maintainable, searchable, evidence-backed prompt and agent resource library from verified source records.

A library is a system: records, identifiers, indexes, exports, and change history that stay consistent with each other. If the exports can drift from the records, the system is incomplete.

## Before creating files

Inspect the existing library, taxonomy, schemas, IDs, naming conventions, export formats, license rules, and changelog. Preserve existing identifiers and user-authored content.

Checklist before writing anything:

- [ ] Existing README, index, and contribution rules read.
- [ ] Schema and ID policy understood.
- [ ] Export formats and generators identified.
- [ ] License and attribution rules known.
- [ ] Duplicate risk assessed against existing records.
- [ ] No synthetic or demonstration records exist in the target.

## Canonical data model

Each resource should have a stable ID and structured metadata for title, category, source, provenance, language, target model, dates, license, content type, intended use, limitations, compatibility evidence, quality assessment, safety review, and lineage.

Use explicit unknown values rather than fabricated data. Keep original text, translation, summary, and adaptation in separate fields/files.

The record schema in this kit (`schemas/prompt-record.schema.json`) is a starting point. Adapt it to the project but preserve the core invariants:

- one stable ID per distinct resource;
- separated dates;
- explicit verification states;
- explicit content classification;
- lineage links instead of silent merges.

## Recommended library organization

Use a structure appropriate to the existing project. A maintainable system commonly includes:

- overview and contribution rules
- taxonomy and category indexes
- one canonical record per resource
- machine-readable metadata export
- source/provenance register
- version history and changelog
- quality and safety review records
- update/release reports

Do not create empty categories or artificial entries merely to make the structure look complete.

## Build process

1. Validate source records and licenses.
2. Normalize taxonomy and metadata.
3. Assign stable IDs using the documented policy.
4. Preserve original provenance and content boundaries.
5. Generate indexes and exports from canonical records where possible.
6. Cross-link related versions, forks, translations, and adaptations.
7. Validate uniqueness, schema, links, counts, and encoding.
8. Produce a release report with known coverage gaps.

### ID policy

A workable default: lowercase ASCII, dot or dash separated, stable across renames, never reused after deletion. If the project has an existing policy, follow it. Record the policy in the library README so future contributors do not invent their own.

### Generation order

Generate in dependency order: canonical records first, then category indexes, then master index, then machine-readable exports, then reports. Exports derived from records are safer than hand-maintained duplicates.

## Quality rules

Never invent resource records, test outcomes, popularity statistics, dates, licenses, or authors. Do not include demonstration data in a production knowledge base. Keep the library auditable and reproducible.

Additional rules:

- A record that cannot be verified stays marked unverified; it is not deleted for convenience.
- An alias points to one canonical record; a mirror does not create a second canonical record.
- A translation is linked to its source and labeled as translation.
- Metadata changes that alter meaning are logged in the changelog.

## Validation before release

- [ ] Every record has a unique ID and parses against the schema.
- [ ] Every internal link resolves.
- [ ] Counts in the index match the records.
- [ ] CSV and JSON exports regenerate from the same source of truth.
- [ ] No record contains fabricated dates, authors, or licenses.
- [ ] Lineage links are bidirectional where the format supports it.

## Release report

```
Coverage: <categories and counts>
Records: <added / changed / removed>
Verification levels: <distribution>
Known gaps: <missing sources or metadata>
License posture: <notes>
Validation: <checks and results>
```
