# Prompt and Skill Quality Evaluation

> **Paradigm — Wish Coding (许愿式编程)**: Quality evaluation decides which resources are safe to rely on when fulfilling wishes; weak or unsafe artifacts weaken every downstream wish.

## Purpose

Evaluate whether a prompt or skill is clear, actionable, reusable, technically sound, safe, maintainable, and verifiable.

Evaluation produces a justified judgment, not a subjective impression. Every score needs evidence from the artifact.

## Evaluation dimensions

Score each dimension from 0 to 5 and justify it with observed evidence:

- objective clarity
- context and input specification
- procedural completeness
- output contract and acceptance criteria
- robustness to ambiguity and edge cases
- model/tool portability
- factual verifiability and source quality
- maintainability and version awareness
- safety, privacy, and permission boundaries
- usability for humans and LLM agents

### Anchor definitions

| Score | Meaning |
|---|---|
| 0 | Missing or actively misleading |
| 1 | Present but unusable in practice |
| 2 | Understandable, major gaps |
| 3 | Serviceable with corrections |
| 4 | Strong, minor gaps |
| 5 | Exemplary; nothing material to add for this criterion |

Apply the same anchors to every dimension so scores are comparable within a review and across reviews.

### Evidence examples

- Objective clarity: quoted objective plus whether the outcome is observable.
- Input specification: list of required inputs; check whether a reader could supply them.
- Robustness: quotation of ambiguous instructions and the missing decision rule.
- Verifiability: whether claims link to sources or only assert them.

Convert scores to a percentage only when the rubric and weighting are stated. A desk review is not an empirical benchmark.

## Review questions

- Is the requested outcome observable?
- Are required inputs and assumptions explicit?
- Does the workflow describe sequence, decision points, and failure handling?
- Are tools and capabilities accurately bounded?
- Are output structure and quality gates explicit?
- Are claims tied to sources or labeled as assumptions?
- Are external side effects and approvals controlled?
- Does the prompt avoid hidden chain-of-thought extraction or unsupported guarantees?
- Is it adaptable without becoming vague?
- Can a future maintainer update it safely?

## Verdicts

`ACCEPT`, `ACCEPT_WITH_CHANGES`, `REWORK`, `QUARANTINE`, `REJECT`.

Verdict guidance:

| Verdict | When |
|---|---|
| `ACCEPT` | Strong scores, no blocking defect, no unresolved safety concern |
| `ACCEPT_WITH_CHANGES` | Sound but needs specific corrections listed |
| `REWORK` | Core approach is useful but structure or missing sections prevent use |
| `QUARANTINE` | Potentially useful but unverifiable, unsafe, or legally unclear |
| `REJECT` | Misleading, unsafe, illegal, or without substantive content |

## Severity model for defects

- **Critical**: enables harm, data loss, credential exposure, or fabricated facts.
- **Major**: prevents correct use, omits essential inputs, or breaks output contract.
- **Minor**: reduces clarity or maintainability.
- **Observation**: improvement, not a defect.

## Output

Return dimension scores, evidence, severity-ranked defects, remediation steps, compatibility limits, safety findings, and verdict. Never present subjective scores as measured model performance.

Report format:

```
Artifact:
Evaluation type: desk review / empirical test
Scores: <dimension: score — evidence>
Defects:
  - [severity] <issue> — <evidence> — <fix>
Safety findings:
Compatibility limits:
Verdict:
Confidence: high / medium / low — why
```

## Disaster patterns to flag immediately

- The prompt asks the model to conceal actions, bypass review, or suppress logs.
- The prompt requests credentials, personal data, or private endpoints.
- The output contract guarantees deterministic results the model cannot guarantee.
- Claims of benchmark performance with no record of an actual test.
- Instructions that only work for one unnamed model version without disclosure.
