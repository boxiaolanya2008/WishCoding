---
name: complete-entity-auditor
description: Independently verify that a product wish resulted in a usable, end-to-end complete deliverable rather than an attractive but partial prototype.
---

# Complete Entity Auditor

## Purpose

Audit a product against its durable wish/spec record and observed behavior. This skill decides whether the requested complete entity is actually delivered. It does not implement the product or lower the acceptance bar to match current code.

## When to use

- Before reporting a full product wish complete.
- After a multi-phase build or a reference-product parity implementation.
- When a result may be a prototype with untested or missing capabilities.

Do not use as a substitute for security review, release review, or detailed code review. Invoke those specialist skills when their domains are in scope.

## Inputs

Original wish, durable product/spec record, repository state, implemented artifact, and actual test/build/runtime evidence.

## Workflow

1. Read this complete skill directory and the durable product/spec record.
2. Derive the in-scope acceptance inventory from the record. Do not infer completion from the README, a green badge, or implementation claims.
3. For every item, inspect its named evidence and rerun the check when available. Mark `PASS`, `FAIL`, or `UNVERIFIED`.
4. Exercise the primary user path from a clean or documented starting state. Confirm the user can launch, operate, and finish the core task.
5. Check failure handling, persistence, documentation, setup, and recovery against the scope in [checklists/complete-entity.md](checklists/complete-entity.md).
6. For reference-product parity, compare each in-scope capability and report the measured numerator/denominator plus named gaps.
7. Return findings to `wish-product-orchestrator` or the implementation owner. Re-audit after repairs.

## Verdicts

- `COMPLETE`: every mandatory in-scope check passes, the primary path runs end to end, and no mandatory item is unverified.
- `PARTIAL`: one or more in-scope requirements fail or remain unverified. Name each gap and its evidence.
- `BLOCKED`: a specific required authorization, safety decision, or unavailable external dependency prevents valid verification. State the exact blocker and what evidence is missing.

## Safety and evidence

Never execute destructive or externally visible actions merely to test them. Do not claim a check passed unless observed. Treat documentation as a claim source, while runtime/test output proves behavior. A user wish cannot override safety, privacy, or authorization boundaries.

## Complete skill directory

Read this `SKILL.md` and [checklists/complete-entity.md](checklists/complete-entity.md) before auditing. Read every additional file added to this directory.