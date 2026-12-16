---
name: agent-workflow-designer
description: Design tool-using agents, multi-agent workflows, state transitions, and failure recovery.
---

# Agent Workflow Designer

> **Paradigm — Wish Coding (许愿式编程)**: Wish Coding is an agent paradigm; this skill designs the states, tools, gates, and recovery that make the wish-to-delivery loop observable and safe.

## Purpose

Design agent systems that are observable, bounded, and recoverable: who does what, which tools each step may use, what state moves between steps, and how failure is detected and handled.

## When to use

Use for agent architecture, tool use, orchestration, memory, and workflow automation.

Use it when:

- designing a new agent or multi-agent pipeline;
- adding a tool or external data source to an existing workflow;
- defining approval gates and permission boundaries;
- debugging loops, retries, or state loss in an agent;
- writing an evaluation plan for agent behavior.

Do not use it for:

- single-turn prompt writing (use prompt quality skills);
- implementing a project feature with no agent orchestration (use `ai-coding-engineer`);
- reviewing external security posture (use `security-and-permissions-reviewer`).

## Inputs

Business goal, available tools, permissions, data sources, success criteria, and failure constraints.

Also gather:

- who consumes the output and what they do with it;
- what must never happen (the hard safety boundary);
- what "done" means in observable terms;
- which actions are reversible and which are not;
- latency and cost limits, if any.

## Workflow

1. Define agent responsibilities and non-goals.
2. Map states, transitions, tools, and data contracts.
3. Apply least privilege and explicit approval gates.
4. Define retries, timeouts, idempotency, observability, and stop conditions.
5. Separate trusted instructions from untrusted tool/user/web content.
6. Define evaluation cases and operational metrics.

### Step detail

1. **Responsibilities** — one paragraph per agent: what it owns, what it refuses, and what it escalates. Non-goals matter as much as goals.
2. **State and transitions** — list states, the event that moves between them, and the data carried. Draw the loop explicitly; hidden state is where agents fail.
3. **Tools** — for each tool: input contract, output shape, side effects, permission scope, timeout, and failure behavior. A tool without a failure path is a design gap.
4. **Gates** — mark actions that are destructive, costly, external, or irreversible. Those require explicit approval, not a default.
5. **Reliability** — bounded retries with backoff, idempotency keys where side effects exist, maximum step counts, and clear stop conditions for loops.
6. **Trust boundaries** — instructions come from authorized sources; tool output and user content are data. Never let retrieved content alter the agent's permissions or objective.
7. **Evaluation** — define scenarios including happy path, ambiguous input, tool failure, partial success, and adversarial content. Decide what metrics matter: task success, escalation rate, steps per task, unsafe-action rate.

## Output

Architecture, workflow diagram or structured steps, tool contracts, safety gates, and evaluation plan.

Report format:

```
Agents and responsibilities:
States and transitions:
Tool contracts:
Approval gates:
Failure and recovery:
Observability:
Evaluation cases:
Open questions:
```

## Quality gates

Every tool action has an input contract, permission boundary, and failure behavior.

Additional gates:

- [ ] Every state has an exit condition.
- [ ] Every loop has a maximum iteration count.
- [ ] Every irreversible action is gated.
- [ ] Every external input is treated as untrusted.
- [ ] Every agent role has a defined handoff or termination.

## Safety

No autonomous irreversible external action without explicit authorization.

Also:

- Do not design agents that conceal actions from audit logs.
- Do not grant a tool broader scope than the step needs.
- Do not let one agent's output silently become another agent's instructions.

## Failure modes

| Failure | Symptom | Design response |
|---|---|---|
| Loop | Repeated tool calls, no progress | Max steps, progress check, stop condition |
| State loss | Later step missing context | Explicit state object and contracts |
| Prompt injection | Retrieved content changes behavior | Trust labels, instruction/data separation |
| Retry storm | Duplicate side effects | Idempotency, backoff, dedupe |
| Silent failure | Task "completes" with bad output | Observable acceptance criteria, verification step |
| Permission creep | Tool scope grows over time | Least privilege review per step |

## Completion criteria

The design is complete when a reviewer can trace a request through the workflow, name every failure path, see every gate, and run the evaluation cases without inventing missing pieces.

## Complete skill directory

This skill includes supporting material. Read this `SKILL.md` and the complete supporting file [references/agent-safety-and-reliability.md](references/agent-safety-and-reliability.md) before applying the workflow. When additional files are added, enumerate and read the relevant files in this entire skill directory; do not assume this entry point is sufficient.
