# Project Skill Discovery and Generation — Execution Prompt

> **Paradigm — Wish Coding (许愿式编程)**: Project skills are the local grammar of wish fulfillment; discovery decides which recurring workflows deserve to become skills.

Inspect the current repository and determine which project-specific agent skills are genuinely needed. Do not use generic skill count targets.

Perform a full repository reconnaissance, read all applicable instructions, and inspect architecture, build/test/release workflows, interfaces, security controls, and existing skills. Enumerate each existing skill directory and read every file in it before deciding whether to reuse, extend, or replace anything.

Create only skills that encode recurring, high-value project knowledge. Place each at `.agent/skills/<skill-name>/`. Each directory must contain a comprehensive `SKILL.md` plus linked supporting files where needed. Supporting files may contain architecture references, API contracts, domain rules, test procedures, checklists, schemas, or policies. Ensure the entry point explicitly says that the entire skill directory is part of the skill and future agents must read all its files.

Write for both maintainers and LLMs. Explain actual repository concepts, source-of-truth paths, dependency boundaries, verified commands, testing, failure recovery, and safety constraints. Do not include demo data, fake examples, guessed commands, or invented architecture. Preserve existing user files and report every created/modified path with validation evidence.

## Discovery procedure

1. Read the canonical instruction file and every nested instruction that applies.
2. Identify project type, modules, entry points, and ownership boundaries from manifests and source.
3. Extract verified commands from build files, task runners, CI, and maintainer docs.
4. Review existing skills completely; mark accurate, stale, conflicting, or redundant ones.
5. Interview the codebase for repeated risk: fragile areas, migrations, release steps, domain rules.
6. Produce a candidate list with evidence, then reduce it to what is worth building.

## Candidate evaluation

For each candidate, answer:

| Question | Evidence required |
|---|---|
| Does this workflow recur? | Instances in docs, history, or maintainer statements |
| Is it non-obvious? | The failure mode without the skill |
| Is it stable? | Paths and contracts unlikely to change soon |
| Can it be grounded? | Files and commands that exist today |
| Does it overlap existing skills? | Existing skill contents |

Reject candidates that are generic best practice, already covered, or unverifiable.

## Skill set design

- Prefer three to six strong skills over a dozen thin ones.
- Separate concerns: navigation, build/release, contracts, security, domain rules.
- Avoid overlapping scopes; cross-link instead of duplicating.
- Give each skill a distinct trigger so the right one is selected.

## Generation checklist per skill

- [ ] Directory name is lowercase kebab-case.
- [ ] Frontmatter has `name` and `description`.
- [ ] Triggers and non-use conditions are stated.
- [ ] Required context and inputs are listed.
- [ ] Workflow steps name real paths and commands.
- [ ] Verified commands include working directory and prerequisites.
- [ ] Failure modes and recovery are described.
- [ ] Security and approval boundaries are stated.
- [ ] Completion criteria are observable.
- [ ] Every supporting file is linked and purposeful.
- [ ] Entry point states that the whole directory must be read.

## Output

Report the candidate list, created skills with rationale, supporting files, validation evidence, and any gaps deliberately left unaddressed. Do not present a skill as grounded if any of its claims remain unchecked.

## Failure handling

- Repository too large: state sampling and prioritize the highest-risk workflows.
- Commands unverifiable: leave them out or mark unverified, never invent.
- Existing system adequate: propose extensions, do not duplicate.
- Requested scope conflicts with safety: stop and report.
