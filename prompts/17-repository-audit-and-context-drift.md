# Repository Instruction and Skill Drift Audit

> **Paradigm — Wish Coding (许愿式编程)**: Drift audits keep instructions truthful, so wishes are executed against the repository as it is, not as documents remember it.

Audit whether project instructions and skills still match the implementation. Read all applicable instruction files and enumerate/read all files in each skill directory. Compare claims against current source, build files, CI, tests, APIs, and release configuration.

## Drift categories

Detect stale paths, renamed modules, invalid commands, outdated dependency versions, contradictory policies, unsupported tool auto-discovery claims, orphaned skill resources, duplicate instructions, missing safety rules, and undocumented workflows.

| Category | Signal | Severity |
|---|---|---|
| Stale path | File or directory no longer exists | High — misleads readers |
| Invalid command | Script missing or renamed | High — blocks work |
| Renamed module | Instruction names old name | Medium — confusion |
| Contradictory policy | Two files disagree | High — unpredictable behavior |
| Unsupported discovery claim | "loaded automatically" without evidence | Medium — false confidence |
| Orphaned skill file | No link from entry point | Medium — skipped in practice |
| Missing safety rule | Risky action not gated | Critical |
| Outdated version claim | Documents an old dependency | Medium |
| Duplicated policy | Copies that can diverge | Low–medium |

## Audit procedure

1. Enumerate instruction files and skill directories.
2. Read each completely.
3. Extract every checkable claim: path, command, version, contract, discovery statement.
4. Verify each against the repository as it exists now.
5. Record evidence for every finding.
6. Classify severity and propose the minimal repair.
7. Validate repairs without changing user-authored intent.

## Claim extraction table

| Claim | Source | Verified against | Status |
|---|---|---|---|
| path exists | | | ok / stale |
| command runs | | | ok / invalid / unverified |
| version | | | ok / outdated |
| discovery behavior | | | documented / tested / unverified |
| contract behavior | | | ok / drifted |

## Repair principles

Classify findings by severity and evidence. Propose minimal repairs, preserve user-authored content, update changelogs where present, and validate all links and references. Never rewrite architecture documentation based only on an LLM's prior understanding.

- Fix the claim, not the whole file.
- Cite the source that proves the new value.
- Do not delete a skill because it is stale; update or mark deprecated with a note.
- Do not "fix" a conflict by deleting one side without maintainer approval.

## Output

```
Findings:
- [severity] <claim> — <source> — <evidence> — <minimal repair>
Instruction files audited: <n>
Skill directories fully read: <n>
Unverified claims: <list>
Recommendations:
```
