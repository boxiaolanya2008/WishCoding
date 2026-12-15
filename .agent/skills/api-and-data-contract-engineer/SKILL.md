---
name: api-and-data-contract-engineer
description: Understand and preserve repository API, protocol, schema, persistence, and integration contracts.
---

# API and Data Contract Engineer

> **Paradigm — Wish Coding (许愿式编程)**: Wish-driven changes must not silently break contracts; this skill preserves APIs, schemas, and data shapes while wishes are fulfilled.

## Purpose

Safely design or modify public interfaces, internal contracts, schemas, persistence models, and external integrations.

A contract is any interface another party depends on: HTTP endpoints, message formats, database schemas, events, files, and tool interfaces. Changing one silently breaks someone.

## When to use

Use when a change touches:

- request/response shapes or status semantics;
- shared schemas or serialization;
- database schema, migrations, or persisted formats;
- events, queues, or integration payloads;
- generated clients or SDKs.

Do not use for purely internal refactors that preserve every contract.

## Required discovery

Inspect source definitions, generated clients, schemas, migrations, API docs, serialization logic, compatibility tests, and consumers. Read all supporting files in this skill directory.

Find the answer to: which definition is authoritative? Who consumes it? What compatibility promise exists? What happens to stored data if the shape changes?

## Workflow

1. Identify the authoritative contract definition.
2. Trace producers, consumers, serialization, validation, and error handling.
3. Determine compatibility requirements and versioning policy.
4. Assess migration, rollout, rollback, and data integrity implications.
5. Implement the narrowest compatible change.
6. Update schema, tests, docs, and generated artifacts according to project policy.
7. Validate old/new compatibility where required.

### Change classification

| Change | Compatibility | Approach |
|---|---|---|
| Add optional field with default | Usually safe | Document default and behavior |
| Add required field | Breaking | Version or migrate consumers first |
| Rename field | Breaking | Dual-write, deprecate, remove later |
| Change type or semantics | Breaking | Version or adapt both sides |
| Remove field | Breaking | Deprecation window, then remove |
| New endpoint | Additive | Auth and rate limits still apply |

## Output

Contract inventory, change classification, consumer impact, migration and rollback plan, tests, and verification evidence.

## Quality gates

- [ ] The authoritative source is named, not inferred.
- [ ] Every known consumer is listed or explicitly marked unknown.
- [ ] Compatibility classification is justified.
- [ ] Migration is idempotent or its non-idempotency is disclosed.
- [ ] Tests cover old and new shapes where compatibility is promised.

## Failure modes

| Failure | Signal | Response |
|---|---|---|
| Schema and code disagree | Validation errors | Determine source of truth from policy |
| Consumer unknown | No call-site trace | Search clients, configs, and docs |
| Migration partial | Mixed old/new data | Design idempotent backfill |
| Silent default change | Behavior differs for absent field | Explicit default and test |

## Constraints

Do not infer API behavior from names alone. Never silently break persisted data or public consumers.

## Complete skill directory

This skill includes supporting material. Read this `SKILL.md` and both supporting files:
- [Contract review method](references/contract-review.md)
- [Migration safety checklist](checklists/migration-safety.md)

When additional files are added, enumerate and read the relevant files in this entire skill directory; do not assume this entry point is sufficient.
