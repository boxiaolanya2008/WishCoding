---
name: wish-product-orchestrator
description: Coordinate the complete skill chain that turns one natural-language product wish into a scoped, implemented, verified, documented deliverable.
---

# Wish Product Orchestrator

## Purpose

Coordinate specialist skills for a complete product wish. This skill owns sequencing, handoffs, the persistent wish record, and iteration until the complete-entity gate passes. It does not replace implementation, security, contract, or release specialists.

## When to use

- The user asks for a complete product, application, agent, or tool from a short wish.
- The request names a reference product or uses wording such as “same as”, “clone”, or “like X”.
- Work spans several subsystems and needs a single product-level completion record.

Do not use for a local bug fix or a narrowly scoped change. Use `ai-coding-engineer` directly for those.

## Inputs

The user's wish, repository state, applicable system prompt, and available specialist skills. Do not require a prewritten specification.

## Workflow

1. Read this complete skill directory, then inspect the workspace and current changes.
2. Invoke the wish-to-product specification in `ai-coding-engineer` to define scope, capability tiers, assumptions, contracts, and observable acceptance checks. For a reference product, verify current primary documentation before claiming parity.
3. Save a durable product record in the repository, normally `docs/wish-spec.md`. Include the original wish, in-scope capabilities, documented defaults and sources, decisions, acceptance checks, current status, and known gaps. Adapt the path if the repository has an established documentation location.
4. Map work items to specialist skills using [references/skill-chain.md](references/skill-chain.md). Read every file in each selected skill directory before applying it.
5. Implement in dependency order. Keep a live checklist in the durable product record. Do not call a prototype complete while in-scope requirements remain.
6. Run the acceptance checks for each capability. Record command, result, and evidence. If a check fails, diagnose and continue the loop.
7. Run `complete-entity-auditor` against the delivered product. Repair findings and re-audit until all mandatory criteria pass or an actual authorization/safety blocker remains.
8. Report completion with verified capabilities, checks, assumptions, measured parity where relevant, and unresolved gaps.

## Autonomy rule

Treat one sentence as authorization to infer ordinary product details, not as permission to invent facts or cross safety boundaries. Resolve missing product choices using documented reference behavior, repository conventions, platform defaults, then the least surprising usable behavior. Record consequential assumptions. Do not pause for routine preference questions. Stop only when a required authorization or safety decision cannot be inferred safely.

## Quality gates

- [ ] A durable wish/spec record exists before substantial implementation.
- [ ] Every in-scope item has a named acceptance check and status.
- [ ] Specialist skills were selected by responsibility, not merely listed.
- [ ] The complete-entity audit ran after implementation.
- [ ] Claims in the final report are backed by observed evidence.

## Complete skill directory

Read this `SKILL.md` and both supporting files before use: [references/skill-chain.md](references/skill-chain.md) and [checklists/product-delivery.md](checklists/product-delivery.md). Enumerate and read every additional file added to this directory.