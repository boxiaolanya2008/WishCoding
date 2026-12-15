# Incremental Knowledge Base Maintenance

Read existing indexes, schemas, changelog, canonical records, and all files in applicable skill directories. Revisit original sources, compare version and metadata changes, preserve IDs, update only evidence-supported fields, retain history, rebuild indexes, and validate exports. Distinguish unavailable sources from deleted resources and never silently erase provenance.

## Maintenance cycle

### 1. Establish the baseline

- Read the index, schema version, and changelog.
- List the records and their last verified dates.
- Note the update window and cutoff.

### 2. Revisit sources

For each record due for review:

- open the canonical URL;
- record whether it resolves;
- capture visible publication and update dates;
- compare content only where a change is claimed.

Do not re-read unchanged content for its own sake; check the source state and move on.

### 3. Classify the result

| Result | Action |
|---|---|
| Source unchanged | Record check date |
| Minor editorial change | Note if meaningful; usually no field change |
| New release or behavior change | Update fields with evidence |
| Source moved | Update canonical URL; keep alias |
| Source unavailable | Mark with last verified date; do not delete |
| Source deleted | Tombstone or remove with documented decision |

### 4. Update narrowly

- Change only what evidence supports.
- Preserve stable IDs and historical values.
- Keep original, translation, summary, and adaptation separate.

### 5. Rebuild and validate

- Regenerate indexes and exports from canonical records.
- Check uniqueness, schema, links, and counts.
- Record unresolved items.

### 6. Log

Every cycle produces a changelog entry, even when nothing changed: the check itself is a result.

## Handling unavailable sources

An unavailable source is not a deleted one. Keep the record, mark it unavailable, store the last verified date, and state the impact on trust. Only remove a record with an explicit decision and a changelog entry.

## Avoiding drift

- Never hand-edit an export that is generated.
- Never renumber IDs.
- Never update a license field without reading the license.
- Never mix two update cycles in one changelog entry.
