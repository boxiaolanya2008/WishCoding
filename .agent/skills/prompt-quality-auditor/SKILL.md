---
name: prompt-quality-auditor
description: Score prompt resources, identify duplicates, weak claims, outdated guidance, and safety risks.
---

# Prompt Quality Auditor

> **Paradigm — Wish Coding (许愿式编程)**: Only resources that pass evidence-based quality review should be trusted when fulfilling wishes.

## Purpose

Judge prompt and skill resources on stated criteria, with evidence, so a collection contains what is useful and safe rather than what is merely popular.

## When to use

Use for quality review, ranking, deduplication, and release readiness.

Do not use it to discover new sources (`prompt-researcher`) or to maintain a library over time (`knowledge-base-maintainer`).

## Inputs

Prompt records, scoring rubric, target models, and validation evidence.

## Workflow

1. Confirm the resource contains substantive content.
2. Verify source and metadata.
3. Score practicality (25), completeness (20), reusability (20), technical currency (15), verifiability (10), documentation (10).
4. Compare with existing records for duplicates and version lineage.
5. Identify unsafe, misleading, stale, or unverifiable claims.
6. Recommend keep, revise, quarantine, or reject.

### Scoring anchors

| Score band | Interpretation |
|---|---|
| High | Usable as-is for the stated purpose |
| Medium | Usable after specific corrections |
| Low | Requires rework before use |
| Zero | Missing, misleading, or unsafe |

Weights above are the default rubric. If the user supplies another weighting, state it; never mix rubrics silently. A weighted percentage is only valid when the weighting is disclosed.

### Evidence rules

- Every dimension score needs one concrete quoted or cited fact.
- A resource with no verifiable source caps verifiability at zero.
- Claims of performance without a recorded test are not evidence.
- Duplicate content is scored once; lineage is recorded.

## Output

Score breakdown, evidence, confidence, duplicate map, risk flags, and remediation list.

```
ID:
Scores: <dimension: score — evidence>
Weighted result: <only if weighting stated>
Duplicates: <IDs and relationship>
Risks: <category, severity, evidence>
Remediation: <specific fixes>
Recommendation: keep / revise / quarantine / reject
```

## Quality gates

A desk-review score must never be described as an empirical model benchmark.

Additional gates:

- [ ] Rubric and weights are stated.
- [ ] Every score has evidence.
- [ ] Safety findings are separate from quality findings.
- [ ] Confidence is justified.

## Failure modes

| Failure | Response |
|---|---|
| Resource contains only a title | Reject as non-substantive |
| Score disagreement with evidence | Prefer evidence; explain |
| Unverifiable popularity claim | Do not score it; flag |
| Rubric mismatch | State the rubric actually used |

## Safety

Do not recommend prompts for credential theft, malware, exfiltration, or bypassing safeguards.

## Complete skill directory

This skill includes supporting material. Read this `SKILL.md` and the complete supporting file [references/evaluation-rubric.md](references/evaluation-rubric.md) before applying the workflow. When additional files are added, enumerate and read the relevant files in this entire skill directory; do not assume this entry point is sufficient.
