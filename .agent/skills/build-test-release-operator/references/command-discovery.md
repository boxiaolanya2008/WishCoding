# Command Discovery and Verification

Derive commands from authoritative repository files: package scripts, Makefiles, task runner configuration, Gradle/Maven files, Cargo metadata, pyproject configuration, CI workflows, and maintainer docs.

For every command, record:

- exact command and working directory
- prerequisite runtime/tool version
- source file that defines or invokes it
- whether it is local, CI-only, destructive, networked, or environment-dependent
- observed result when executed

Do not substitute familiar commands from another framework. If no canonical command is documented, inspect scripts and configuration, then label any inferred command as unverified until run safely.

## Where commands live

| Ecosystem | Typical source |
|---|---|
| Node.js | `package.json` scripts, workspace configuration, lockfile |
| Python | `pyproject.toml`, `setup.cfg`, `tox.ini`, Makefile |
| Java | `pom.xml`, `build.gradle`, wrapper scripts |
| Rust | `Cargo.toml`, `Makefile` |
| Go | `Makefile`, `go.mod`, CI files |
| Any | CI workflow files, container entry points, task runners, maintainer docs |

Prefer the command the CI actually runs. That is the closest evidence of a supported path.

## Verification record

```
Command:
Working directory:
Defined in:
Prerequisites:
Side effects: none / local write / network / destructive
Last run:
Observed result:
Confidence: verified / inferred / unverified
```

## Environment caveats

- Wrapper scripts pin tool versions; use them when the project provides them.
- Environment variables may change behavior; record names, never values.
- Some commands need services (databases, emulators). If unavailable, record the limitation instead of substituting a different check.

## Safe practice

1. Run read-only commands without special approval.
2. Confirm scope before running commands that write, format, migrate, or delete.
3. Do not run deployment or publish commands during verification.
4. Capture the first lines and the exit status; summarize without hiding errors.
