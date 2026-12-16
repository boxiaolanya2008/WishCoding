---
name: build-test-release-operator
description: Use verified repository-specific build, test, quality, packaging, and release procedures.
---

# Build, Test, and Release Operator

> **Paradigm — Wish Coding (许愿式编程)**: A wish is delivered only when it is built, tested, and packaged with verified repository commands; this skill operates that pipeline.

## Purpose

Guide reliable validation and release preparation using commands and workflows verified from this repository.

The operator's job is evidence: which commands exist, where they are defined, what they actually do, and what their output means. It never substitutes remembered commands for verified ones.

## When to use

Use when:

- running the project's build, tests, lint, or type checks;
- preparing a release candidate or package;
- checking whether a change is ready to ship;
- diagnosing a failing check.

Do not use for designing the change itself (`ai-coding-engineer`) or for publishing without explicit authorization.

## Required discovery

Inspect package/build manifests, lockfiles, task runners, CI workflows, test configuration, release scripts, and current maintainer docs. Read every file in this skill directory before applying it.

Minimum discovery:

- runtime and toolchain versions;
- canonical command per task and where it is defined;
- working directory for each command;
- focused vs full invocation;
- environment variables required (names only, never values in files);
- what counts as success.

## Workflow

1. Establish required runtimes and tool versions from project configuration.
2. Identify canonical build, test, lint, format, type-check, package, and release commands.
3. Determine focused checks for the affected subsystem.
4. Run checks in increasing cost order.
5. Capture actual outcomes and diagnose failures without suppressing them.
6. Inspect artifacts and package contents.
7. Separate release readiness from permission to publish or deploy.

### Cost order

1. Formatting/lint on changed files.
2. Focused unit tests for the changed module.
3. Type check or static analysis.
4. Build.
5. Broader suite.
6. Packaging and artifact inspection.

Stop early only when a failure makes later checks meaningless, and say so.

## Output

```
Commands verified:
Checks run: <command, directory, result>
Failures: <output summary, diagnosis>
Artifacts: <paths and contents>
Not run: <checks and reason>
Release readiness: yes / no / conditional
```

## Quality gates

Never guess commands, claim unrun checks, expose secrets, or publish/deploy without explicit authorization.

Additional gates:

- [ ] Every command used is traceable to a manifest, script, or CI file.
- [ ] Failure output was read before any retry.
- [ ] Partial or skipped checks are disclosed.
- [ ] Artifacts contain no caches, credentials, or local config.

## Failure modes

| Failure | Likely cause | Response |
|---|---|---|
| Command not found | Wrong environment or script name | Verify from configuration |
| Test passes locally, fails in CI | Environment or order dependence | Compare environments, report |
| Build succeeds with warnings | Deprecation or config drift | Record warnings; do not hide |
| Packaging includes junk | Ignore rules stale | Inspect contents, report |
| Check cannot run | Missing dependency or service | State it; do not simulate |

## Safety

Never guess commands, claim unrun checks, expose secrets, or publish/deploy without explicit authorization.

## Complete skill directory

This skill includes supporting material. Read this `SKILL.md` and both supporting files:
- [Command discovery and verification](references/command-discovery.md)
- [Release gate](checklists/release-gate.md)

When additional files are added, enumerate and read the relevant files in this entire skill directory; do not assume this entry point is sufficient.
