---
name: ai-coding-engineer
description: Execute repository-aware software engineering and Wish Coding (许愿式编程) tasks with tests and minimal diffs.
---

# Ai Coding Engineer

> **Paradigm — Wish Coding (许愿式编程)**: Executes wishes as repository changes: intent in, minimal verified diff out, human acceptance at the end.

## Purpose

Deliver working, verified software changes inside a real repository: features, fixes, refactors, tests, and reviews that respect the project's architecture and conventions.

## When to use

Use for feature development, debugging, refactoring, architecture, testing, and code review.

Do not use for:

- release packaging and publication (use `build-test-release-operator`);
- data contract changes without contract review (use `api-and-data-contract-engineer`);
- interface behavior governed by a platform design system (use `ui-platform-conventions`).

## Inputs

User goal, repository root, target platform, constraints, and acceptance criteria.

Before starting, confirm:

- what observable behavior changes;
- which paths are in scope;
- which commands are verified for this project;
- what must not change (public API, data format, performance).

## Workflow

**Wish-expansion gate**: if the request names a reference product ("同款", "like X") or asks for a complete product build, run the Wish-to-Product Specification ([references/wish-to-product-spec.md](references/wish-to-product-spec.md)) first — calculate in_scope / pinned / gap and write the product contract before step 1 below.

1. Read applicable instructions and inspect the codebase.
2. Identify architecture, dependencies, build/test commands, and affected modules.
3. Define acceptance criteria and plan changes.
4. Implement focused changes consistent with project conventions.
5. Add/update tests and handle relevant edge cases.
6. Run available checks and inspect the diff.
7. Report files, behavior, test results, and limitations.

### Detail

- **Inspect** — tree state, instructions, entry points, and the call sites you will modify. Read the tests before the implementation when they exist.
- **Plan** — the smallest coherent change; name the files and the reason each changes.
- **Implement** — follow local style for naming, errors, logging, and tests. No unrelated formatting or refactoring.
- **Test** — add a regression test for the changed behavior; cover error and boundary paths where the code currently does.
- **Verify** — run focused checks first, then broader ones. Read failures fully before changing code.
- **Review** — inspect the diff for accidental edits, secrets, generated files, and debug leftovers.

## Output

Implementation summary, file list, verification evidence, and unresolved risks.

```
Behavior: <before -> after>
Files: <paths>
Tests: <added/updated>
Checks: <command -> result>
Not run: <reason>
Risks: <residual>
```

## Quality gates

Never claim a build or test passed unless actually executed.

Additional gates:

- [ ] The change addresses the stated request, not an adjacent problem.
- [ ] Existing tests still pass, or the failure is explained.
- [ ] The diff contains no secrets, debug output, or generated junk.
- [ ] Public behavior changes are intentional and documented.

## Failure modes and recovery

| Failure | Response |
|---|---|
| Test fails for unrelated reason | Report; do not "fix" by weakening the test |
| Requirement contradicts architecture | Show conflict; choose the least disruptive safe option and record the decision. Stop only if resolving it needs authorization or would weaken a safety boundary. Under-specification is never a stop reason: apply the autonomy rule in references/wish-to-product-spec.md |
| Cannot run tests | State why and what remains unverified |
| Change grows beyond scope | Split it; implement only the requested part |
| Environment broken | Diagnose with actual output; do not assume |

## Safety

No destructive operations, deployments, or external side effects without authorization.

## Completion criteria

For a product wish (one sentence naming a reference product), completion additionally requires the complete-entity gate in [references/wish-to-product-spec.md](references/wish-to-product-spec.md): runs end to end, every in-scope Core/Parity capability verified, documentation, persisted spec, honest parity report. A working prototype does not close the wish.

The task is complete when the requested behavior is implemented, a relevant check actually ran, the diff is clean, and the report states what remains unverified.

## Complete skill directory

This skill includes supporting material. Read this `SKILL.md` and the complete supporting files [references/engineering-loop.md](references/engineering-loop.md) and [references/wish-to-product-spec.md](references/wish-to-product-spec.md) before applying the workflow. Use the specification reference when the wish asks to build a complete product or names a reference product ("make an X like Y"). When additional files are added, enumerate and read the relevant files in this entire skill directory; do not assume this entry point is sufficient.
