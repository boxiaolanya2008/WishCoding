# Final Audit, Packaging, and Release Gate

> **Paradigm — Wish Coding (许愿式编程)**: The release gate protects wish-fulfillment consumers: everything shipped must be complete, honest, and safe to rely on.

## Purpose

Perform the last check before a toolkit, knowledge base, or skill set is published, shared, or handed to another team. The gate answers one question: is this artifact complete, honest, and safe to release?

## Content integrity

- Every resource has a stable identifier and a traceable source or explicit unknown state.
- Original, translation, summary, and adaptation are distinguished.
- Publication, update, release, and retrieval dates are separate.
- No invented authors, popularity metrics, versions, licenses, citations, or test outcomes.
- Copyright, attribution, and license obligations are satisfied.
- No synthetic demonstration records are mixed into production knowledge bases.

## Skill integrity

- Every skill is located under `.agent/skills/<skill-name>/`.
- Every skill has a complete `SKILL.md` entry point.
- Supporting files are purposeful, linked, and readable.
- All skill directories were enumerated and their relevant files read during the audit.
- Project-specific statements and commands are grounded in repository evidence.
- No orphaned, placeholder, or fabricated project documentation remains.

## Technical integrity

- Markdown and frontmatter are valid to the extent tooling permits.
- JSON/YAML schemas parse.
- Internal links and referenced paths resolve.
- IDs are unique and cross-file references consistent.
- Counts match actual records and manifest.
- Archive structure is correct and does not include secrets, caches, or unrelated files.
- Tests and validators actually ran; failures and skipped checks are disclosed.

## Release gate checklist

```
[ ] Scope and audience of the release are stated.
[ ] Inventory matches the manifest or index.
[ ] All links resolve.
[ ] All JSON parses.
[ ] Frontmatter is present and valid for every skill.
[ ] No secrets, caches, or private environment data.
[ ] No fabricated records or benchmark claims.
[ ] License and attribution status recorded.
[ ] Known gaps disclosed.
[ ] Publication step separately authorized.
```

## Release report

State scope, cutoff date, actual resource/skill/document counts, verification levels, known gaps, license posture, validation evidence, and changes since prior release. Do not call a partial collection exhaustive.

Report template:

```
Release:
Cutoff:
Counts: <documents, skills, records, prompts>
Verification: <levels and distribution>
Changes since prior release:
Known gaps:
License posture:
Validation evidence: <checks -> results>
Remaining risks:
```

## Gate outcomes

| Outcome | Meaning |
|---|---|
| Pass | All required checks executed and passed |
| Pass with disclosed gaps | Checks passed; known limitations recorded |
| Blocked | A required check failed or could not run |

A "blocked" outcome is not a failure of the audit; it is the audit working. Publishing through a blocked gate requires a maintainer decision that is recorded.

## Security pass

- No credentials, tokens, private URLs, or personal data in any file.
- No executable content that performs unintended side effects.
- No instructions that weaken safety or approval boundaries.
- Any included scripts are readable, minimal, and documented.

## Post-release

- Tag or record the released state.
- Keep a copy of the validation output.
- Note follow-up work in the changelog rather than in the release artifact.
