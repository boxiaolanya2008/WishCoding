# Complete Skill Directory Reader

> **Paradigm — Wish Coding (许愿式编程)**: Complete-directory reading ensures agents apply a skill's full operational definition when fulfilling wishes, not just its summary.

When a task may benefit from an agent skill, search the repository's supported skill roots and inspect the skill directories that match the task. Do not assume a skill consists of one Markdown file.

## Protocol

For each applicable skill:

1. Read `SKILL.md` completely.
2. Enumerate all files and nested directories beneath that skill directory.
3. Read every supporting document, reference, checklist, schema, policy, script, and nested instruction that contributes to the skill.
4. Follow internal links to skill-owned resources and resolve them.
5. Inspect executable scripts before running them; do not run unsafe or destructive scripts without authorization.
6. Record unreadable or missing files and explain their impact.
7. Reconcile contradictions between entry point and supporting files; prefer explicit versioned policy or raise the conflict.
8. Apply the skill only after understanding its complete operational definition.

Do not stop after `SKILL.md` if additional files exist. Do not indiscriminately read unrelated skills. If the tool cannot recursively enumerate directories, use available file listing/search capabilities or explain the limitation.

## Reading record

Maintain a short record for the task:

```
Skill:
Entry point read: yes/no
Files enumerated: <n>
Files read: <paths>
Files unreadable: <paths and impact>
Links followed: <paths>
Conflicts found: <entry point vs support file>
Decision: apply / partially apply / do not apply
```

## Why partial reading fails

- Support files often contain the actual constraints: approval gates, migration steps, threat checks.
- Entry points summarize; errors live in the detail.
- A skill may have been extended after its entry point was written.
- Partial application produces plausible output that violates the skill's own rules.

## Conflict resolution

When `SKILL.md` and a supporting file disagree:

1. Prefer the more specific and explicitly versioned statement.
2. Prefer the stricter safety rule.
3. Record the conflict and apply the safer interpretation.
4. Do not silently discard either file.

## Scope discipline

Reading the entire directory of an applicable skill is required. Reading every skill in the repository is not. Use task relevance to select skills, then read each selected skill completely. Unreadable binaries or inaccessible files are reported rather than guessed at.

## Output

State which skills were considered, which were applied, what was read, and any limits to complete reading. If a skill was skipped, say why.
