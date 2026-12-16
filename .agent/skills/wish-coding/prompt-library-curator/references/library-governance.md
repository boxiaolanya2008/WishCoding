# Library Governance

Maintain stable IDs, canonical source records, taxonomy definitions, version lineage, and changelog history. Keep original text, translation, summary, and adaptation distinct. Generate exports from canonical records where feasible. Validate uniqueness, schema, links, source provenance, and license obligations before release. Do not populate the library with synthetic demo records.

## Stable identifiers

- IDs are assigned once and never reused.
- Renaming a record does not change its ID.
- Aliases point to a canonical ID; they are not second records.
- The ID policy is written down in the library README.

## Taxonomy discipline

- Every record belongs to exactly one primary category.
- Categories are defined before use.
- Empty categories are not created to look complete.
- Cross-category relationships are expressed as links, not duplicate records.

## Content separation

| Field | Holds |
|---|---|
| original | Source-language text, unchanged |
| translation | Translated text, linked to source |
| summary | Derived description, labeled |
| adaptation | Modified version, with what changed |
| metadata_only | Link and facts without stored text |

Never overwrite one with another. Never present a summary as the original.

## Generation and exports

- Records are the source of truth.
- Indexes and exports are generated or verified against records.
- A hand-edited export drifts; regenerate instead.

## Release validation

- [ ] IDs unique and stable.
- [ ] Schema parses for every record.
- [ ] Links resolve.
- [ ] Counts match.
- [ ] Provenance and dates present.
- [ ] License obligations respected.
- [ ] No synthetic records.

## Change history

Every meaningful change gets a changelog entry: additions, removals, reclassifications, license changes, and provenance corrections. The changelog is how a reader trusts the library over time.
