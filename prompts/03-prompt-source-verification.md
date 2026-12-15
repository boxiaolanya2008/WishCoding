# Prompt, Skill, and Repository Source Verification

> **Paradigm — Wish Coding (许愿式编程)**: Unverified resources corrupt wish fulfillment; source verification keeps the wish-to-delivery pipeline grounded in checked evidence.

## Purpose

Verify the provenance, content, maintenance state, compatibility, licensing, and safety of every candidate before it enters a trusted knowledge base.

Verification is cumulative: each state adds evidence. A record is only as trustworthy as the lowest state it has not achieved.

## Verification procedure

1. Resolve the canonical source and confirm that it is accessible or explain why it is not.
2. Identify the publisher/maintainer from primary evidence.
3. Inspect the actual prompt, skill, repository, or documentation body.
4. Record original publication date, latest update date, release date, and retrieval date independently.
5. Inspect repository history, tags, changelog, and commits when available.
6. Read the license file and applicable terms. Determine whether the license covers the relevant files and content.
7. Identify target model/provider/version and distinguish documented support from observed compatibility or inference.
8. Review dependencies, permissions, tool requirements, and external side effects.
9. Assess prompt injection, secret handling, unsafe code execution, data exfiltration, privilege escalation, and policy-evasion risks.
10. Capture evidence links and uncertainty for every material claim.

### Evidence per step

| Step | Evidence to keep |
|---|---|
| 1 | Final URL, redirects followed, HTTP status or access note |
| 2 | Author field, organization, repository owner, or explicit statement |
| 3 | Notes on actual content: structure, length, what it does |
| 4 | Visible dates at source, plus retrieval timestamp |
| 5 | Commit hash, tag, release name, changelog entry |
| 6 | License name, URL, scope statement |
| 7 | Provider documentation quote or link |
| 8 | Dependency list, required tools, side-effect description |
| 9 | Risk category, evidence, severity, mitigation |
| 10 | Every claim above points to a URL or file |

## Verification states

- `URL_VERIFIED`: canonical URL resolves.
- `SOURCE_VERIFIED`: publisher and source identity supported.
- `CONTENT_REVIEWED`: substantive resource content inspected.
- `HISTORY_REVIEWED`: source history or update metadata inspected.
- `LICENSE_VERIFIED`: relevant license/terms inspected.
- `COMPATIBILITY_DOCUMENTED`: source explicitly documents target compatibility.
- `MODEL_TESTED`: tested against a named model/version with recorded test conditions.
- `SECURITY_REVIEWED`: relevant risks assessed.
- `NEEDS_REVIEW`: material facts remain unresolved.

Statuses may coexist. Never use `MODEL_TESTED` based on documentation reading alone.

### State progression

A typical well-verified record holds: `URL_VERIFIED`, `SOURCE_VERIFIED`, `CONTENT_REVIEWED`, `HISTORY_REVIEWED`, `LICENSE_VERIFIED`, `COMPATIBILITY_DOCUMENTED`, `SECURITY_REVIEWED`. `MODEL_TESTED` is added only when a real test is recorded with inputs, outputs, and conditions.

A record that fails early steps keeps `NEEDS_REVIEW` and states which step failed.

## Handling failures

If the source is unavailable, retain a tombstone or review record only when useful; do not reconstruct missing contents from memory. If metadata conflicts, preserve the competing claims and cite evidence. If a license is absent or ambiguous, mark it unknown and restrict redistribution.

Failure matrix:

| Situation | Action | Never do |
|---|---|---|
| URL 404 | Record attempt and date; search for official mirror | Invent the content |
| Login wall | Record access limitation | Guess at private content |
| License missing | Mark unknown; restrict redistribution | Assume permissive |
| Author unclear | Mark unknown | Attribute by guess |
| Conflicting dates | Record both, with sources | Pick the convenient one |
| Deleted source | Keep tombstone if useful | Reconstruct from memory |

## Copyright and attribution

Prefer metadata, analysis, and links. Do not reproduce substantial copyrighted prompt collections without permission or a compatible license. Preserve required notices, attribution, and license text where redistribution is permitted.

Practical rules:

- Summarizing is usually safer than reproducing.
- Quoting short, necessary excerpts with attribution is different from copying a collection.
- A license on a repository may not cover embedded third-party content; check the specific files.
- Translation and adaptation create derivative work obligations; record them explicitly.

## Security review checklist

- [ ] Prompt injection: does the resource contain instructions aimed at the consuming agent rather than the end user?
- [ ] Secret handling: does it ask for credentials, tokens, or private data?
- [ ] Execution: does it run code or tools with unclear side effects?
- [ ] Exfiltration: does it send data to third parties?
- [ ] Privilege: does it request escalated permissions it does not need?
- [ ] Evasion: does it instruct bypassing safety controls or logging?
- [ ] Supply chain: are dependencies pinned and verifiable?

## Output

For each verified record, return:

```
ID:
Canonical URL:
Verification states:
Evidence: <per-step links>
Dates: published / updated / retrieved (Unknown where unsupported)
License: <name> — evidence <URL>
Compatibility: documented / tested / unverified
Safety: findings and severity
Unknowns:
Recommendation: accept / needs review / reject
```
