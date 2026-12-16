# Architecture Mapping Method

Record the repository's actual architecture only after inspection.

For each subsystem, identify:

- authoritative directory and entry point
- responsibility and explicit non-responsibilities
- public interfaces and consumers
- dependencies and dependency direction
- persistent state and external integrations
- extension points and invariants
- related tests and operational documentation

Prefer links to source files over copied implementation details. Mark uncertain relationships as unverified. For monorepos, map package boundaries independently before describing cross-package relationships.

## Method

1. **Boundaries first.** Find the package manifests and workspace configuration. List packages and their roots.
2. **Entry points.** Locate executables, servers, CLIs, and exported library surfaces.
3. **Trace a request.** Follow one concrete path from entry to data store. This reveals the real layering.
4. **Name responsibilities.** One sentence per module. If you cannot state it without "and", it may be doing too much.
5. **Draw dependencies.** Record imports and calls; note direction. Circular dependencies are findings.
6. **Find state.** Databases, files, caches, queues, external services. Note who owns each.
7. **Find extension points.** Interfaces, plugin hooks, configuration.
8. **Align with tests.** Tests show intended boundaries and often the real contracts.

## Subsystem record

```
Subsystem:
Directory:
Entry point:
Responsibility:
Non-responsibilities:
Public interfaces:
Consumers:
Depends on:
Depended on by:
State:
Invariants:
Tests:
```

## Monorepo notes

- Map each package independently before cross-package flows.
- Distinguish shared libraries from copies.
- Record build order and release coupling.

## Evidence rules

- Every claim points to a file or a command result.
- Uncertain relationships are labeled "unverified".
- A diagram without sources is a sketch, not architecture.
