# Tool Adapter Notes

Use adapters only when a target tool requires a distinct discovery location or metadata format. Keep canonical policy and skill content in one maintained source where feasible. Avoid copying complete policies into multiple files because copies drift.

Before claiming automatic loading, verify the exact product, client, version, workspace settings, and documented precedence. Record tested behavior separately from documentation-based expectations.

## When an adapter is warranted

Create an adapter when at least one of these is true:

- The tool reads a specific filename or directory that other tools do not.
- The tool requires extra metadata (frontmatter fields, rule scopes, activation syntax).
- The tool applies its own precedence rules that change how canonical files are interpreted.
- The tool's context loader treats supporting skill files differently.

Do not create an adapter merely because the tool exists. An unused adapter is maintenance cost.

## Adapter anatomy

Keep every adapter to four parts:

1. **Canonical pointer** — one link to `AGENTS.md`, plus the statement that the canonical contract governs.
2. **Discovery notes** — where this tool actually looks, and what it does with what it finds.
3. **Tool-specific constraints** — approval behavior, sandboxing, context limits, and anything genuinely unique.
4. **Verification reminder** — confirm behavior for the exact product and version instead of assuming.

Anything longer belongs in the canonical contract, a skill, or a reference file.

## Anti-patterns

- Repeating the full operating contract in every adapter so each copy drifts.
- Claiming "this file is loaded automatically" because the filename matches a convention.
- Encoding one tool's workspace paths, user names, or tokens in a shared adapter.
- Letting an adapter override a safety rule from the canonical contract.
- Adding an adapter for a tool the repository does not use.

## Testing discovery

Record the result, not the intention:

```
Tool / version:
File placed:
Request used to test:
Observed discovery: yes / partial / no
Supporting files loaded: yes / no / unknown
Notes:
```

If discovery fails, document the manual loading step instead of inventing a workaround that depends on undocumented behavior.
