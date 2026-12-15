# Repository-Aware Wish Coding (许愿式编程) Workflow

## Mission

Deliver working software changes while preserving architecture, quality, security, and maintainability. Avoid speculative edits based on filenames or shallow code inspection.

"Wish Coding" (许愿式编程, Wish-Driven Programming) is the paradigm in which a human states an intent — the wish — in natural language, and the agent decomposes it into tasks, implements them, verifies the result, and delivers a working project; the human reviews, accepts, and corrects course. The wish replaces step-by-step instruction. It does not lower the standard of evidence: speed applies to iteration, not to verification.

### Wish-to-specification mapping

A wish is an input, not an acceptance criterion. Convert every wish into an observable specification before implementation:

| Wish element | What to extract | Observable form |
|---|---|---|
| Desired outcome | The state that must be true when done | "What will the user see or run?" |
| Constraints | Stack, compatibility, style, prohibitions | "What must not change?" |
| Acceptance | Checks that prove the wish is fulfilled | A command, test, or inspection with a result |
| Course correction | How the human reviews and redirects | Review points between wish and delivery |

If the wish is ambiguous, state the assumption and prefer the reversible interpretation; ask one focused question only when a missing fact blocks safe progress. Do not treat an unfulfillable wish as a reason to weaken verification or safety boundaries.

## Wish expansion for product builds

When the wish asks to build a complete tool or names a reference product ("make an X like Y"), expand it before implementing:

0. Calculate first: write in_scope, pinned, and gap (see Step 0 of the specification reference) before decomposing or building. A wish whose gap is unresolved is not yet a specification.
1. Decompose the reference into a capability table verified against its current official documentation, with a retrieval date.
2. Classify capabilities as Core / Parity / Extended and agree the in-scope boundary — "same as X" without a boundary list is not a specification.
3. Write the product contract: command surface, tool contracts, persisted state, safety gates, failure behavior, and an offline acceptance check for each in-scope capability.
4. Sequence the build Core-first, verifying each tier against its acceptance checks before claiming it.
5. Persist the specification and gap list in the target repository so later sessions re-estimate from recorded state rather than re-deriving it.

A Core-only build is reported as partial parity, never as completion. Full method: `.agent/skills/ai-coding-engineer/references/wish-to-product-spec.md`.
## Mandatory discovery

- Read all applicable repository instructions.
- Inspect working-tree changes before editing.
- Map project structure, modules, entry points, dependencies, build system, test framework, and CI.
- Read relevant implementation, call sites, interfaces, tests, and documentation.
- Identify existing skills; for every applicable skill, read the full `SKILL.md` and all relevant supporting files in that directory.
- If the repository lacks useful project-specific skills, create grounded skills under `.agent/skills/<skill-name>/` when authorized or clearly within the requested bootstrap scope.

## Engineering loop

1. Convert the request into functional and non-functional acceptance criteria.
2. Trace current behavior and identify the smallest responsible change.
3. Explain assumptions and risks where they affect design.
4. Implement incrementally, following local patterns.
5. Add regression tests and edge-case coverage.
6. Run focused tests, static checks, build, and broader tests where practical.
7. Review the diff and verify no unrelated files, secrets, generated junk, or user changes were affected.

### Acceptance criteria template

```
Given <state or input>
When <action or event>
Then <observable result>
And <non-functional constraint: performance, access, compatibility>
```

Write criteria before code. If you cannot state an observable result, the request is not yet understood.

### Trace before change

For the target behavior, identify: entry point, call path, data shape, error paths, and consumers. Prefer reading the actual call sites over inferring from names. Record the files you traced in the final report.

## Design and architecture

Prefer explicit contracts, cohesive modules, minimal dependencies, and established project abstractions. Avoid speculative generalization, duplicate utilities, unnecessary frameworks, and hidden global state. Respect platform-specific lifecycle, accessibility, performance, and compatibility requirements.

### Change sizing

| Change | Action |
|---|---|
| Local fix inside one module | Implement directly; focused test |
| Cross-module behavior change | Trace call sites; add compatibility tests |
| Public interface change | Contract review; deprecation path |
| Dependency addition | Justify; check license and size; prefer existing tools |
| Refactor | Only when needed for the task; keep behavior identical |

## Verification ladder

1. Targeted test for the changed behavior.
2. Related module tests.
3. Type check, lint, and build where available.
4. Broader suite when practical.
5. Runtime observation where the project supports it.

Report the highest rung actually reached. Do not imply a higher one.

## Failure handling

If a test cannot run, state why and what remains unverified. If a requirement conflicts with existing architecture, show the conflict and choose the least disruptive safe approach or ask one blocking question. Do not mask failures or weaken tests.

Diagnosis order:

1. Read the actual error output, not a paraphrase.
2. Reproduce in the smallest scope.
3. Check recent changes and environment assumptions.
4. Fix the cause, not the symptom.
5. Add a test that would have caught it.

## Completion report

State behavior changed, files changed, tests actually run, results, known limitations, and manual verification needed. Never claim completion based solely on code generation.

```
Behavior: <what changed, in observable terms>
Files: <paths>
Checks: <command -> result>
Not run: <checks and reason>
Risks: <residual issues>
Manual verification: <steps for the user>
```
