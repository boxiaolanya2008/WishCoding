# Codex Project Adapter

Follow `AGENTS.md` as the canonical shared contract, plus all applicable path-specific instructions and Codex configuration. Inspect the repository before editing. Read complete skill directories, not only their `SKILL.md` entry points. Preserve user changes, execute authorized work, run available checks, and report evidence without claiming unrun tests.

## Canonical source

[`AGENTS.md`](AGENTS.md) is authoritative. This adapter is deliberately short: it records only what differs for a Codex-style environment and points back to the contract.

## Codex-specific discovery notes

- Read `AGENTS.md` files that apply to the working directory, including nested ones that scope rules to subpaths.
- Inspect any repository-provided agent configuration and sandbox or approval settings before acting.
- Treat network access, file writes, and command execution as environment capabilities that must be verified, not assumed.
- Verify how the active Codex surface discovers skill directories; do not assume `.agent/skills/` is loaded.

## Operating checklist

- [ ] Applicable instructions read in full.
- [ ] Project type and verified commands identified from configuration.
- [ ] Working tree inspected; user changes preserved.
- [ ] Applicable skill directories enumerated and every relevant file read.
- [ ] Acceptance criteria stated in observable terms.
- [ ] Checks executed in increasing cost order; results recorded.
- [ ] Diff inspected for unrelated changes, secrets, and generated artifacts.
- [ ] Completion report distinguishes verified, unverified, and blocked items.
