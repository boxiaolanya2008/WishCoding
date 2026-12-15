# Global Prompt and Agent Resource Research

> **Paradigm — Wish Coding (许愿式编程)**: Wish Coding quality depends on its resource layer: every verified prompt, skill, and workflow improves how wishes are decomposed, executed, and verified.

## Mission

Find current, useful, reusable prompt resources, agent instructions, skill systems, model guidance, and workflow patterns from global sources. Optimize for evidence quality and practical utility rather than raw item count.

A narrow, verified set that a team can actually use beats a broad list of unread links. Treat every candidate as unproven until its original source has been inspected.

## Scope control

Translate the requested year/date range into explicit start and end dates. For a request for the current year, stop at the current date; never include future publications. Define categories, target languages, model families, inclusion thresholds, and search budget before collection.

Write the scope down before searching:

```
Start date:
End date (inclusive):
Categories:
Languages:
Model families:
Source types accepted:
Inclusion threshold:
Search budget (queries/time):
Exclusions:
```

If the user gave only a year, resolve both boundaries explicitly and record the decision. If the request is open-ended in a way that would produce unlimited work, propose a bounded scope and proceed.

## Source hierarchy

1. Official provider documentation, model guides, API references, cookbooks, and official repositories.
2. Original author repositories, release histories, and project documentation.
3. Peer-reviewed research, preprints, standards, and technical papers.
4. Maintained prompt/agent/skill libraries with traceable provenance.
5. Practitioner communities and reproducible case studies.
6. Secondary articles as leads only, not final proof.

Do not count a resource twice because a secondary article repeats it. Trace it to the original.

## Research method

- Decompose each category into query themes, synonyms, languages, and model-specific terms.
- Search broadly, then inspect original sources.
- Follow links to source repositories, commits, releases, documentation, and licenses.
- Check publication history and update activity separately.
- Inspect actual resource contents; a title or search snippet is insufficient.
- Compare sources and identify derivative copies.
- Track inaccessible, deleted, archived, or moved sources explicitly.
- For time-sensitive facts, prioritize current official documentation and record retrieval date.

### Query design

For each theme, generate variants:

| Variant type | Example transformation |
|---|---|
| Synonym | "prompt engineering" / "prompt design" / "instruction design" |
| Concrete artifact | "system prompt" / "agent instructions" / "skill file" |
| Model-specific | "<provider> prompting guide" |
| Format-specific | "prompt template" / "prompt library" / "eval rubric" |
| Language | English, plus the user's requested languages |

Stop expanding a theme when new queries return mostly known sources.

### Triage rules

- Title matches but content is trivial: record as low value, do not promote.
- Content matches but source is anonymous or unverifiable: keep as unverified lead.
- Content matches and original source is verifiable: promote to candidate record.
- Content is a copy of a known source: note lineage instead of a new record.

## Resource taxonomy

General reasoning; structured output; writing; coding/Wish Coding (许愿式编程); debugging/testing; repository context; agent orchestration; skills; tool calling; research; multimodal image/video/audio; data analysis; automation; evaluation; safety/security; model-specific optimization; education; domain workflows.

Categories exist to organize coverage, not to imply equal value. Report coverage per category so gaps are visible.

## Required metadata

Stable ID; canonical title; category/subcategory; original language; resource type; author/maintainer; provider/model/version; original publication date; last verified update date; retrieval date; canonical URL; repository URL; commit/release; license and evidence; intended users; use cases; limitations; dependencies; provenance; verification status; quality score and rationale; safety review; duplicate/lineage references.

Use `Unknown` where evidence is missing. Do not leave a field blank if it was investigated and not found; blank looks like oversight, `Unknown` records the uncertainty.

## Evidence and integrity

Search snippets are discovery leads only. Verify claims at the original source. Distinguish first publication, last modification, release date, and retrieval date. Use `Unknown` where unsupported. Never infer authorship, popularity metrics, license, or compatibility. Label translations and AI adaptations separately from original material.

Evidence standard per claim:

| Claim type | Minimum evidence |
|---|---|
| Exists at URL | URL opened and content matches |
| Authored by X | Attribution visible at source or in repository metadata |
| Published on date D | Date visible at source; not from search snippet |
| Licensed L | License file or terms at source |
| Supports model M | Provider docs state it, or a recorded test exists |
| Popular | A cited, dated metric; otherwise omit |

## Deliverable

Produce a research register, category coverage report, source list, verification status, quality rationale, unresolved metadata, and explicit coverage limitations. Do not claim the collection is exhaustive unless the search scope and evidence justify that claim.

## Report structure

```
Scope: <dates, categories, languages, budget>
Register: <records with IDs and verification states>
Coverage: <category -> count -> quality note>
Sources: <canonical URLs>
Unknowns: <fields marked Unknown, with why>
Excluded: <leads rejected and reason>
Limitations: <what the search could not reach>
```

## Failure handling

- Network or access failure: record the attempt, the date, and the fallback source if any.
- Source moved: follow redirects, record the new canonical URL, keep the old one as an alias.
- Source deleted: keep a tombstone only if it is useful; never reconstruct content from memory.
- Conflicting metadata: preserve both claims with evidence rather than choosing silently.
