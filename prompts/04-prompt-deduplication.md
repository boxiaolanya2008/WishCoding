# Prompt Resource Deduplication and Lineage Analysis

> **Paradigm — Wish Coding (许愿式编程)**: Deduplication preserves one canonical record per resource, so wish decomposition always draws from an authoritative source instead of drifting copies.

## Objective

Identify exact duplicates, near-duplicates, forks, translations, adaptations, and version updates without destroying provenance.

Deduplication is a provenance operation, not a deletion operation. The goal is one canonical record per distinct resource, with every related artifact still traceable.

## Comparison dimensions

- normalized title and canonical URL
- repository origin, owner, commit, release, and file path
- prompt body structure and distinctive instruction sequences
- objective, workflow, inputs, outputs, and constraints
- model/provider target
- publication and update chronology
- license and attribution lineage

Normalization rules:

- Ignore formatting, whitespace, and casing for comparison, but never alter stored source text.
- Normalize URLs: scheme, trailing slash, tracking parameters, and mirror domains.
- Compare headings and instruction order, not only hashes; rewritten duplicates rarely match byte-for-byte.
- Treat distinctive phrases, examples, and named workflows as fingerprints.

## Classification

- `EXACT_DUPLICATE`: same substantive content and provenance.
- `MIRROR`: copied content hosted elsewhere.
- `FORK`: derivative with independent changes and history.
- `TRANSLATION`: same source adapted to another language.
- `ADAPTATION`: material changes to structure, scope, or behavior.
- `VERSION_UPDATE`: same maintained resource with meaningful revisions.
- `RELATED_NOT_DUPLICATE`: shared concepts but distinct implementation.

### Classification guide

| Observed | Classify as | Action |
|---|---|---|
| Identical text, same author | `EXACT_DUPLICATE` | One record; alias the other |
| Identical text, different host | `MIRROR` | One canonical; mirror recorded as alias |
| Same base, divergent edits and history | `FORK` | Separate records, cross-linked |
| Same content, new language | `TRANSLATION` | Separate content classification, linked |
| Restructured, rescoped, or retargeted | `ADAPTATION` | Separate record with lineage |
| Same maintainer, newer revision | `VERSION_UPDATE` | One record, version history |
| Overlapping topics, different implementation | `RELATED_NOT_DUPLICATE` | Both retained, related link |

When two classes could apply, choose the one that best preserves provenance obligations. A translation of a fork is a translation with fork lineage, not a plain duplicate.

## Procedure

1. Normalize metadata without changing source text.
2. Compare canonical source and repository history.
3. Compare content semantically, not only by title or hash.
4. Record changed sections and meaningful behavioral differences.
5. Select a canonical record based on provenance and maintainership, not popularity alone.
6. Preserve aliases, source URLs, license, authorship, and lineage.
7. Never merge distinct licenses or erase translation/adaptation attribution.
8. Retain version history and explain merge decisions.

### Canonical selection criteria

Rank candidates by:

1. Original authorship evidence.
2. Maintained history and current activity.
3. Completeness of the resource.
4. Clarity of license and provenance.
5. Only then: visibility or popularity.

A more popular mirror never replaces the original as canonical.

## Merge and alias policy

- Merging records means designating one canonical ID and keeping the others as aliases, not deleting history.
- Do not merge across incompatible licenses; cross-link instead.
- Do not merge a translation into its source; keep both with explicit relationship.
- Do not merge a fork that has diverged materially; link it.
- Explain every merge decision in the record notes or changelog.

## Output

Provide canonical ID, related IDs, classification, evidence, substantive differences, license implications, and recommended action. Do not silently delete records.

Report format:

```
Canonical:
Related:
Classification:
Evidence:
Differences:
License impact:
Action: keep / merge as alias / link as related / quarantine
Rationale:
```
