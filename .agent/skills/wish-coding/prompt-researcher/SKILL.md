---
name: prompt-researcher
description: Discover prompt resources from primary sources and produce evidence-backed candidate records.
---

# Prompt Researcher

> **Paradigm — Wish Coding (许愿式编程)**: Wish Coding improves as better resources are discovered; this skill finds them at primary sources with recorded evidence.

## Purpose

Produce candidates that are worth verifying: real resources, from real sources, with enough metadata to decide whether they belong in a trusted collection.

## When to use

Use when asked to discover prompts, prompt techniques, model-specific guidance, or global prompt resources.

Do not use it for evaluation (`prompt-quality-auditor`) or for library construction (`prompt-library-curator`), though a research task usually ends by handing off to both.

## Inputs

Research scope/date range, target categories, preferred providers, search budget, and required output format.

## Workflow

1. Translate the request into search themes and date constraints.
2. Search official documentation, original repositories, papers, and communities.
3. Open primary sources and inspect actual content.
4. Record author, dates, license, version, URL, model compatibility, and retrieval date.
5. Label unknown metadata; do not infer publication dates from crawl dates.
6. Classify candidates and record evidence and unresolved questions.

### Search practice

- Start with the provider's own documentation for model-specific guidance.
- Use repository search for collections and skill systems; inspect commits, not only the landing page.
- Record excluded leads and the reason, so coverage is auditable.
- Stop a theme when results repeat known sources.

## Output

A candidate register, source links, date confidence, coverage gaps, and next research directions.

```
Candidate:
Canonical URL:
Source type: provider / author repository / paper / community / secondary
Author:
Dates: published / updated / retrieved (Unknown allowed)
License:
Model compatibility: documented / tested / unverified
Why it matters:
Open questions:
```

## Quality gates

At least one primary source per candidate; search snippets alone never qualify as verified evidence.

Additional gates:

- [ ] The resource body was opened, not just the listing.
- [ ] Date fields are distinguished.
- [ ] Derivative copies are traced to the original.

## Failure modes

| Failure | Response |
|---|---|
| Only secondary coverage found | Record as lead; do not promote |
| Access blocked | Record limitation and date |
| Conflicting dates | Record both with sources |
| Search returns noise | Refine themes; log the attempt |

## Safety

Reject credential theft, malware, data exfiltration, and security-bypass prompt payloads from recommended collections.

## Complete skill directory

This skill includes supporting material. Read this `SKILL.md` and the complete supporting file [references/research-evidence.md](references/research-evidence.md) before applying the workflow. When additional files are added, enumerate and read the relevant files in this entire skill directory; do not assume this entry point is sufficient.
