---
name: project-architecture-navigator
description: Navigate this repository's real architecture, module boundaries, dependencies, and source-of-truth files.
---

# Project Architecture Navigator

> **Paradigm — Wish Coding (许愿式编程)**: Before a wish can be fulfilled, an agent must know the real module boundaries and source-of-truth files; this skill maps them.

## Purpose

Help contributors and LLM agents understand the actual architecture before proposing or making changes.

Architecture knowledge is load-bearing. A wrong module map produces edits in the wrong layer, duplicated abstractions, and contract breaks.

## When to use

Use when:

- onboarding to the repository;
- planning a change across modules;
- locating the authoritative definition of config, schema, or behavior;
- assessing blast radius before editing;
- documenting or auditing architecture claims.

Do not use as a substitute for reading the code you will change; use it to know where to read.

## Required discovery

Read repository instructions and inspect manifests, entry points, module directories, dependency declarations, interfaces, and tests. Read all files in this skill directory, not only this entry point.

## Workflow

1. Identify repository and package boundaries.
2. Trace the execution path from entry point through core modules.
3. Identify ownership, dependency direction, extension points, and shared abstractions.
4. Locate source-of-truth definitions for configuration, schemas, API contracts, and domain rules.
5. Map the target change to affected modules and downstream consumers.
6. Verify architectural claims against current source before documenting them.

### Output artifacts

For each subsystem you describe, capture:

- path and entry point;
- responsibility and explicit non-responsibilities;
- public interfaces and consumers;
- dependencies and direction;
- persistent state and external integrations;
- extension points and invariants;
- tests and operational docs.

## Supporting material

- [Architecture mapping method](references/architecture-mapping.md)
- [Change impact checklist](checklists/change-impact.md)

## Failure modes

| Failure | Signal | Response |
|---|---|---|
| Guessed module role | Name suggests one thing, code another | Read the entry point and callers |
| Shadow source of truth | Two configs disagree | Identify which is loaded |
| Missing consumer | Change breaks an untracked caller | Search imports, routes, and config |
| Stale diagram | Documentation older than code | Verify against source |

## Constraints

Do not invent module responsibilities or diagrams. Keep architecture references evidence-backed and update them when implementation changes.

## Completion criteria

A reader can identify the entry point, the owning module, the authoritative files, and the consumers for a given change without further guessing.

## Complete skill directory

This skill includes supporting material. Read this `SKILL.md`, [references/architecture-mapping.md](references/architecture-mapping.md), and [checklists/change-impact.md](checklists/change-impact.md) before applying the workflow. Enumerate and read all relevant files in this entire skill directory; do not assume this entry point is sufficient.
