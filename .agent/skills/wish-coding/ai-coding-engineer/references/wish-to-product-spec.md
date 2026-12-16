# Wish-to-Product Specification

Turn a one-sentence wish that names a reference product ("make an X like Y") into an executable product specification before any code is written. A product wish is a contract about behavior, not a topic.

## When this applies

Use when the wish asks to build a complete tool, app, or agent rather than change existing code — and especially when it names a reference product ("同款", "like Claude Code", "an alternative to X").

## Step 0: Calculate before building

Before any code exists, compute whether the one-sentence wish can reach parity:

- `in_scope` = capabilities verified in the reference documentation and marked in scope.
- `pinned` = capabilities the wish itself explicitly or unambiguously determines.
- `gap` = in_scope − pinned.

Rules:

- Write down in_scope, pinned, and gap before starting. The calculation is cheap; rework is not.
- **Autonomy rule (one sentence = one complete entity)**: never stop to ask clarifying questions by default. When the gap is large, fill every gap with a documented default — the reference product's own documentation first, then platform conventions, then the minimal behavior that makes the wish usable. Record every assumption in the spec artifact with its source. The only reason to stop is a safety or authorization conflict, never a missing detail.
- Parity fraction = (in-scope capabilities with a recorded passing acceptance check) / in_scope. Report it as a fraction with evidence, never as a feeling.
- Never begin building before in_scope, pinned, and gap exist in writing.

## Step 1: Decompose the reference

List what the reference product actually does, from its own documentation — not from memory. Every row needs a source.

| Capability | Reference behavior (with source) | In scope? | Acceptance check |
|---|---|---|---|

Rules:

- Verify the reference feature list against current official docs; record the retrieval date.
- Reference sources, in order of authority: provider official documentation > release notes and changelogs > the official repository. Blogs, reviews, and third-party summaries are discovery leads only, never the boundary source.
- Mark each capability in-scope, out-of-scope, or deferred. "Same as X" without a boundary list is not a spec.
- An acceptance check must be runnable or inspectable: a command, a file, an observed behavior.

## Step 2: Classify capabilities by core tier

| Tier | Meaning | Example (agent CLIs) |
|---|---|---|
| Core | Nothing works without it | request loop, tool execution, input/output |
| Parity | Expected for the reference to count as "the same" | streaming, session history, permission prompts |
| Extended | Differentiators that can lag | plugins, sub-agents, IDE integration |

Deliver tier by tier. A Core-only build must be reported as partial parity, never as "done, same as X".

## Step 3: Write the product contract

Before implementation, fix in writing:

- Command surface: exact invocations, flags, and modes.
- Tool contracts: name, input schema, output shape, side effects, confirmation requirement.
- State: what persists between turns/sessions and where.
- Safety gates: which actions require confirmation; which are refused outright.
- Failure behavior: what the user sees when the backend, network, or a tool fails.
- Offline verifiability: how each acceptance check runs without the external dependency (mock mode, fake server, fixtures).

## Step 4: Sequence the build

1. Core loop with a deterministic offline harness (mock planner or fake server) — proves the loop before any real backend.
2. Each Parity capability, each verified against its acceptance check.
3. Extended capabilities last, or explicitly deferred with a written gap list.
4. Re-calculate the parity fraction after every tier; update the written gap list before starting the next one.
5. Persist the spec, capability table, and gap list as an artifact in the target repository (for example `docs/wish-spec.md`) so the next session re-estimates from recorded state instead of re-deriving it.

Every step ends with executed verification, per the engineering loop in [engineering-loop.md](engineering-loop.md). Never report a tier as delivered on the strength of code alone.

## Harness patterns (offline acceptance)

Every in-scope capability needs an acceptance check that runs without the external dependency:

- **Deterministic mock planner**: a scripted sequence that exercises the full loop (request → tool → result → finish) with no backend.
- **Fake server**: a local endpoint replaying recorded or streamed responses; verifies parsing, retries, and streaming behavior.
- **Fixtures**: captured reference outputs compared against produced output.
- **Inspection checks**: for persistent state, verify the file or record exists with expected content after the action.

Record each as `check → command → result`. A capability without a runnable check stays unverified no matter how good the code looks.

### Acceptance check patterns by capability class

| Capability class | Runnable check pattern |
|---|---|
| Interactive input/output | Pipe a scripted input sequence; assert prompts appeared in order and the process exits cleanly |
| Streaming output | Local fake server emitting chunked responses; assert tokens arrive incrementally and in order, not only at the end |
| Tool execution loop | Fake server requests a tool call; assert the side effect occurred and the tool result was fed back |
| Permission gates | Pipe a denial answer; assert the target file is unmodified (content and timestamp) and the denial was reported back |
| Persistent state / resume | Perform an action, restart the process, assert the state file exists with expected content |
| Context/instruction loading | Place a fixture instruction file in the workspace; assert its content reaches the model request (fake-server echo or debug dump) |
| Undo / checkpoints | Mutate a file, trigger restore, assert content reverts exactly |
| Extension mechanisms (plugins/hooks/protocols) | Register a fixture extension; assert discovery, invocation, and graceful failure on a broken fixture |
| Destructive-command safety | Offer a command matching the deny patterns; assert refusal without execution even when approval is granted |

Pick the pattern that matches the capability, adapt paths to the target project, and record the executed result. An unrunnable check is a gap, not a pass.
## The complete entity (完整体)

A one-sentence wish is fulfilled as a **complete entity**, not a skeleton. Delivery is complete only when all of these hold:

1. **Runs end to end**: the artifact executes as a user would use it — installed, launched, and driven through its main flow.
2. **Every in-scope Core and Parity capability is implemented**, each with a recorded passing acceptance check from the harness library.
3. **Usable documentation exists**: how to run it, what it does, what it deliberately does not do.
4. **The spec artifact persists** in the repository: capability table, assumptions with sources, gap log, parity fraction.
5. **The parity report is honest**: the delivered fraction is stated with evidence; anything missing is listed as a named gap, never smoothed over.

A build that satisfies 1–2 but not 3–5 is "working prototype", not a complete entity. Label it as such and finish the rest — the wish was for the entity, not the prototype.

## Limits: no AGI claims

This skill executes bounded wish pipelines: a wish, a documented boundary, a build, verified delivery. It does not and must not claim general intelligence, AGI, or open-ended autonomy. If a wish asks for AGI itself, the honest response is: state what a bounded system can deliver today toward that wish (a complete entity in the named domain), list what remains research, and build the bounded part. Never fabricate capabilities to satisfy the wording of a wish.
## Step 5: Report parity honestly

```
Reference product: <name> — <doc source, retrieval date>
Core: <delivered / partial / missing, with evidence>
Parity: <per-capability status>
Re-estimation log: <tier → parity fraction → date, one line per tier>
Extended: <delivered / deferred>
Verified gaps: <what still differs, with the acceptance check that proves it>
```

"If I can't name the gap, I can't claim parity." A one-sentence wish is fulfilled when every in-scope acceptance check has a recorded pass — not when the code compiles.