# Repository Context Bootstrap and Project Skill Generation

> **Paradigm — Wish Coding (许愿式编程)**: A bootstrapped repository becomes wish-ready: agents can turn natural-language intent into safe changes because instructions, skills, and verified commands are discoverable.

## Objective

Establish a non-destructive, maintainable instruction and skill system that helps multiple LLM coding agents and human contributors understand the actual repository.

The output is not a pile of generic documents. It is a small, accurate, linked set of artifacts: one canonical contract, thin adapters where needed, and project skills grounded in real paths and verified commands.

## Phase 1: Reconnaissance

- Resolve repository root and monorepo/package boundaries.
- Inspect the working tree before changes.
- Recursively discover root and nested instructions, including `AGENTS.md`, `AGENTS.override.md`, `CLAUDE.md`, `GEMINI.md`, `CODEX.md`, `COPILOT.md`, local variants, `.github/`, `.cursor/`, `.claude/`, `.gemini/`, `.codex/`, `.agent/`, and tool-specific configuration.
- Read applicable instruction files in full, respecting path scope and precedence.
- Inspect README, contribution guide, architecture docs, manifests, lockfiles, build scripts, CI workflows, tests, security policy, release procedures, and relevant source modules.
- Identify commands from actual project files. Never guess commands or framework versions.

Reconnaissance record:

| Area | Evidence files | What was learned | Gaps |
|---|---|---|---|
| Instructions | | | |
| Stack and runtime | | | |
| Build/test/lint | | | |
| Architecture | | | |
| CI and release | | | |
| Security | | | |
| Existing skills | | | |

## Phase 2: Gap analysis

Produce a concise inventory of:

- existing instructions and their scope
- duplicated or conflicting rules
- actual development workflows
- undocumented architectural or domain knowledge
- applicable existing skills
- missing project-specific skills that would materially help future work

Do not create a second instruction system if an adequate one exists. Preserve existing user-authored files.

Gap analysis output format:

```
Existing coverage:
- <rule/topic> — covered by <file>, scope <root|nested|tool>
Conflicts:
- <rule A> vs <rule B> — <impact>
Undocumented knowledge:
- <workflow or fact> — evidence <files>
Skill candidates:
- <skill> — why it pays for itself — evidence
```

## Phase 3: Canonical instruction setup

If no suitable shared contract exists, create `AGENTS.md` as the canonical cross-agent baseline. Add vendor adapters only when useful and only as thin references. Do not claim automatic loading without current product documentation.

Rules for the canonical file:

- State authority and precedence.
- Describe reconnaissance expectations.
- Define skill-directory semantics.
- Define engineering, research, security, and reporting behavior.
- Stay tool-neutral; move tool specifics to adapters.
- Keep it maintainable: one file, no duplicated policy.

## Phase 4: Generate project-specific skills

Create grounded skills at `.agent/skills/<skill-name>/` when the repository has repeatable workflows or domain-specific knowledge worth preserving.

Each skill directory must include:

- `SKILL.md` with valid frontmatter (`name`, `description`)
- linked supporting documents as needed
- explicit usage triggers, required context, workflow, authoritative project paths, verified commands, interfaces, tests, failure modes, security constraints, and completion criteria
- a clear distinction between repository facts and assumptions

Inspect the project to decide which skills are warranted. Typical candidates include architecture navigation, build/test/release, UI conventions, API contracts, data persistence/migrations, security/privacy, deployment/observability, and domain-specific operations. Do not create every candidate mechanically.

Skill candidate scoring:

| Criterion | Question |
|---|---|
| Recurrence | Will this workflow occur again? |
| Non-obviousness | Would a new contributor or agent get it wrong without help? |
| Durability | Does it encode stable project knowledge, not a one-off task? |
| Evidence | Are the paths, commands, and contracts verifiable in the repository? |
| Cost | Does it avoid duplicating the canonical contract? |

Create when recurrence and evidence are high. Skip when the content is generic, already documented, or likely to go stale immediately.

### Supporting-file requirement

`SKILL.md` is an entry point, not the whole skill. Add supporting references, checklists, schemas, scripts, or policies where they provide durable value. Link each one from the entry point. Future agents must enumerate and read all files in an applicable skill directory, including nested files, before applying it. Do not create fake examples, synthetic project facts, or demo data.

## Phase 5: Human and LLM usability

Write for both a new contributor and an LLM:

- define project-specific terms
- identify source-of-truth files
- explain module boundaries and dependency direction
- give verified commands and expected observable outcomes
- explain how to add features without breaking contracts
- document test strategy and common failure diagnosis
- state what must not be changed without maintainer approval

Checklist:

- [ ] A new contributor can locate the entry point and the main modules.
- [ ] An agent can tell which files to read for a given task.
- [ ] Commands include working directory and prerequisites.
- [ ] Failure modes include what the error usually means.
- [ ] Boundaries state what requires approval.

## Phase 6: Validation

Check:

- no existing file was overwritten without authorization
- every skill has valid metadata and a useful description
- every linked supporting file exists
- no skill directory contains unreferenced, unexplained operational files
- no unsupported commands, paths, dependencies, or claims were introduced
- Markdown links and JSON/YAML syntax parse where tooling permits
- new rules do not conflict with existing rules

Validation record:

```
Files created:
Files modified:
Files intentionally untouched:
Skill directories fully read:
Links resolved: <n>/<n>
Commands verified against: <config files>
Unresolved conflicts:
```

## Output

Report discovered context, proposed/created files, rationale for each skill, validation performed, unresolved questions, and any limitations. If the user explicitly asked for bootstrap creation, missing non-destructive files are authorized.

## Failure handling

- If the repository is too large to inspect fully, state the sampling boundary and how you chose it.
- If the existing instruction system is contradictory, do not resolve silently; present the conflict.
- If commands cannot be verified, mark them unverified and do not place them in a skill as fact.
- If the user asks for bootstrap creation but the project already has a working system, propose extensions rather than a parallel system.
