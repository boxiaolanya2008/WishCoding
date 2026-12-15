# Release Readiness and Reproducibility

> **Paradigm — Wish Coding (许愿式编程)**: Release readiness is the acceptance layer of Wish Coding: a delivery is complete only when it is reproducible, evidenced, and authorized.

Determine release requirements from repository configuration and maintainer documentation. Verify versioning, changelog, dependency lock, build/test/lint commands, packaging, signing, provenance, licenses, security checks, and rollback expectations where applicable.

Run only authorized actions. Distinguish local validation from publication or deployment. Capture exact commands and outcomes, but do not expose secrets or private environment data. Check that generated artifacts are reproducible where the project supports it and that package contents exclude caches, credentials, local configuration, and unrelated files.

Do not publish, deploy, tag, sign, or overwrite releases without explicit authorization for that action. Report blockers and evidence.

## Readiness areas

| Area | Evidence to check |
|---|---|
| Version | Version file, tag policy, changelog entry |
| Dependencies | Lockfile present and consistent with manifest |
| Build | Build command and successful output |
| Tests | Focused and full suites, results |
| Lint/type | Configured checks and results |
| Packaging | Artifact contents and metadata |
| Licenses | Dependency and project licenses |
| Security | Secret scan, dependency audit where available |
| Provenance | Signing or attestation requirements |
| Rollback | Documented recovery path |

## Procedure

1. Read release documentation and CI configuration.
2. Identify the canonical release command sequence.
3. Run local checks in increasing cost order.
4. Inspect the produce artifacts; list contents.
5. Confirm no secrets, caches, or local files are included.
6. Record exact commands, working directories, and results.
7. Prepare the release report without performing publication.

## Reproducibility

- Build from a clean state where possible; note cached dependencies.
- Use locked dependency versions.
- Record toolchain versions.
- Note any non-deterministic step honestly rather than claiming reproducibility.
- Compare artifact hashes when the project supports deterministic builds.

## Report

```
Release candidate:
Version:
Checks run: <command -> result>
Artifacts: <paths and contents>
Excluded: <what was intentionally left out>
Known failures:
Skipped checks:
Authorization needed for: <publish/deploy/tag/sign>
```

## Boundaries

- Local verification is not release authorization.
- A passing build does not imply passing tests.
- A signed artifact does not imply correct contents.
- Do not rotate credentials, modify release metadata, or delete prior artifacts during a readiness check.
