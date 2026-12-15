# Instruction Discovery and Conflict Resolution

> **Paradigm — Wish Coding (许愿式编程)**: A clear instruction hierarchy keeps wish execution predictable when multiple rules apply to the same change.

Discover instructions from the workspace root down to the target file's directory, plus tool-specific and user-provided constraints. Read each applicable file fully. Record source, scope, and precedence.

## Discovery order

1. Platform policy and tool permission boundaries.
2. The user's current explicit request and constraints.
3. Instruction files at the repository root.
4. Nested instruction files between root and target path.
5. Tool-specific configuration and rules.
6. Conventions inferred from the code itself.

Root and nested files are not equal: a nested file refines behavior for paths beneath it. Read both before deciding which applies.

## Precedence

Resolve conflicts in this order:

1. platform safety and tool permission boundaries
2. user's current explicit request
3. applicable project-maintainer instructions
4. more specific path-scoped project instructions over general project rules
5. tool-specific adapter guidance
6. general conventions inferred from code

This ordering does not authorize violating safety or hiding conflicts. Preserve contradictory instructions and explain the conflict when it materially affects implementation. Do not assume a filename is auto-loaded by a tool; confirm the active product's current discovery rules. Prefer one canonical shared policy with thin adapters instead of duplicated divergent instruction copies.

## Conflict log

Record every material conflict:

```
Sources: <file A> vs <file B>
Conflict: <what each says>
Resolution: <which applied and why>
User impact: <behavior difference>
Open question: <what a maintainer must decide>
```

## Common conflict types

| Type | Example | Handling |
|---|---|---|
| Scope conflict | Root says "run all tests"; nested says "run module tests" | Nested wins for its paths |
| Authority conflict | Two files claim to be canonical | Prefer maintainer-owned; report the other |
| Safety conflict | A project rule asks to skip review | Safety wins; refuse and report |
| Version conflict | Docs describe an older command | Prefer verified configuration |
| Tool conflict | Adapter contradicts canonical contract | Stricter rule holds on safety |

## Resolving without destroying context

- Keep both statements in your working notes.
- Apply the higher-priority rule and state which one you followed.
- Do not edit instruction files to "fix" a conflict unless the user asked for that change.
- If the conflict affects the deliverable, report it instead of silently choosing.

## Discovery record

```
Instructions found:
- <path> — scope — loaded: yes/no
Tool config found:
- <path> — scope
Conflicts:
- <summary>
Commands and conventions verified from:
- <files>
```
