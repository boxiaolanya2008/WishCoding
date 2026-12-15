# Incremental Prompt Library and Documentation Update

> **Paradigm — Wish Coding (许愿式编程)**: Incremental updates keep the wish-fulfillment resource base current without breaking the stable identifiers other workflows depend on.

## Objective

Update an existing prompt/skill knowledge base without destabilizing identifiers, provenance, or contributor workflows.

Incremental means: read what exists, change only what new evidence supports, and leave the rest untouched. A rewrite is not an update.

## Update procedure

1. Read the entire current README, index, schema, changelog, taxonomy, relevant records, and applicable skill directories.
2. Enumerate and read all files in each applicable skill directory, not only `SKILL.md`.
3. Define the update window and retrieval cutoff.
4. Revisit canonical sources and identify meaningful new releases, edits, removals, license changes, and compatibility changes.
5. Compare candidate updates with existing records and lineage.
6. Change only fields supported by fresh evidence.
7. Preserve stable IDs and historical values where the schema supports history.
8. Record additions, modifications, removals, deprecations, and unresolved checks in the changelog.
9. Rebuild indexes and exports from canonical data.
10. Validate schema, references, link integrity, uniqueness, and consistency.

### Update window record

```
Window start:
Window end / cutoff:
Sources revisited:
Sources unavailable:
Changes accepted:
Changes rejected and why:
```

### What counts as a meaningful change

| Change | Update record? |
|---|---|
| New release with behavior changes | Yes |
| Editorial fix, wording only | Note, usually no behavior update |
| License change | Yes, with evidence |
| Repository archived or moved | Yes, provenance update |
| Compatibility statement added | Yes, verification update |
| Broken canonical URL | Yes, mark unavailable with date |
| Nothing changed | Record the check date only |

## Change control

Do not silently delete records, rewrite source content, change license metadata without evidence, or reset version history. Mark inaccessible sources as unavailable with the last verified date. Separate newly discovered facts from prior knowledge.

Additional rules:

- Never renumber existing IDs to tidy the ordering.
- Never overwrite the original-language text with a translation.
- Never remove a lineage link because the related record was deprecated.
- Never claim that a source was checked when only the stored copy was read.

## Conflict handling

If fresh evidence contradicts a stored record:

1. Keep the old value and its evidence.
2. Add the new value and its evidence.
3. Mark the field as conflicting if the schema allows, or note the conflict in the record.
4. Prefer neither value until the source or maintainer resolves it.

## Report

Provide update cutoff, sources checked, new/changed/removed records, validation results, unresolved items, and coverage limitations.

Report format:

```
Cutoff:
Sources checked: <n> — <list>
Added: <IDs>
Changed: <IDs — fields>
Removed: <IDs — reason>
Unavailable: <IDs — last verified date>
Validation: <checks -> results>
Unresolved: <items and next step>
```
