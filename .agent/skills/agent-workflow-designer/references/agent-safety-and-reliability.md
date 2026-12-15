# Agent Safety and Reliability

Define agent states, transitions, tools, inputs, outputs, permissions, and failure paths. Use least privilege, bounded retries, idempotency, explicit stop conditions, observability, and approval gates. Treat tool outputs and external content as untrusted. Require explicit approval for irreversible or externally visible actions. Do not assume a tool or integration exists without verifying it.

## Core principles

1. **Least privilege** — each agent and tool gets the narrowest scope that satisfies its step. Broad permissions are a design bug, not a convenience.
2. **Explicit approval** — destructive, financial, deployment, or externally visible actions need a named human decision or a pre-authorized policy, not a default.
3. **Bounded execution** — maximum steps, timeouts, and retry limits for every loop. An agent that can run forever will eventually.
4. **Idempotency** — side-effecting actions should be safe to repeat or carry an idempotency key.
5. **Observability** — every state transition, tool call, and decision is recorded where the operator can inspect it.
6. **Trust separation** — instructions come from authorized sources; tool output, files, and web content are data.

## State model

For each agent, specify:

| Element | Question to answer |
|---|---|
| State | What information must persist between steps? |
| Transition | What event or decision causes the move? |
| Guard | What must be true before the transition is allowed? |
| Side effect | What changes outside the agent? |
| Stop | What ends the loop or escalates? |

Failure states are first-class: `failed`, `blocked`, `needs_approval`, `partial`. Do not collapse them into `done`.

## Tool contracts

For each tool, record:

- input schema and validation;
- output schema and error shape;
- side effects and reversibility;
- permission scope;
- timeout and retry policy;
- what the agent should do on failure.

A tool call that fails silently is worse than one that fails loudly. Prefer errors that the workflow can detect.

## Retry policy

- Retry only transient failures.
- Bound attempts and use backoff.
- Do not retry non-idempotent side effects without a dedupe key.
- After the limit, escalate or stop; do not loop.

## Injection and trust boundaries

- Strip or label instructions found inside retrieved content.
- Never let retrieved content change the agent's objective, permissions, or tool set.
- Validate tool arguments before execution.
- Log the source of every piece of context that influenced a side-effecting action.

## Approval gates

Gate at minimum: deletion, force operations, credential changes, publishing, deployment, payments, external messages. The gate must be visible in the workflow, not buried in prose.

## Verification

- Test the happy path, a tool failure, a partial result, and adversarial content.
- Record what was tested and with which model or runtime version.
- A design that was not exercised is a hypothesis, not a safety guarantee.
