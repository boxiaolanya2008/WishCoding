# 许愿式编程工具包 — Wish Coding Kit

*(formerly: Universal AI Prompt Engineering and Agent Workflow Kit)*

A model-agnostic, repository-oriented toolkit built around **Wish Coding (许愿式编程, Wish-Driven Programming)**: a human states an intent — the wish — in natural language, and an agent decomposes it into tasks, implements them, verifies the result, and delivers a working project; the human reviews, accepts, and corrects course. This kit governs how those wishes are researched, grounded in repository context, executed through prompts and skills, and accepted with evidence. It is designed to be adapted to a real repository rather than populated with fictional project details.

## What this kit is

- A **wish-coding (许愿式编程) workflow — the core paradigm**: prompts and skills that turn natural-language intent into verified, working software (see `prompts/08-wish-coding-workflow.md` and the `ai-coding-engineer` skill).
- A **content kit**, not an application. Everything here is Markdown, JSON, and directory structure. There is no build step, runtime, or dependency tree.
- A **starting point for repository context**: a canonical contract (`AGENTS.md`), thin vendor adapters, a set of reusable skills, and a library of task prompts.
- A **quality standard**: every artifact in this kit is written to be inspected, verified, and adapted — never copied wholesale into a project and left unexamined.
- A **governance model**: stable identifiers, explicit unknown values, separated provenance fields, and a strict "no synthetic demonstration data" rule.

## What this kit is not

- It is not automatically discovered by any AI product. Filenames and skill roots are portable conventions, not a compatibility guarantee.
- It is not a prompt collection. It contains operational prompts and skills, not a corpus of example prompts to mimic.
- It is not a replacement for a project's own instructions, tests, architecture docs, or maintainers.
- It is not an empirical benchmark. Any quality claim in this repository is a desk-review judgment unless a test is explicitly recorded.

## Core operating principles

- Inspect before editing; preserve existing user work.
- Use `AGENTS.md` as the portable shared instruction baseline where appropriate.
- Treat vendor-specific files as adapters, not proof of automatic loading.
- A skill is a complete directory, not only `SKILL.md`.
- For every applicable skill, enumerate and read all relevant files in that skill directory, including nested supporting documents.
- Generate project-specific skills under `.agent/skills/<skill-name>/` based on actual repository architecture and recurring workflows.
- Do not create generic filler skills or synthetic demonstration data.
- Verify claims, commands, source dates, licenses, tests, and compatibility.
- Report what was actually inspected and executed.

## Repository contents

| Path | Contents | Read it when |
|---|---|---|
| [`AGENTS.md`](AGENTS.md) | Canonical shared operating contract | Before any work in an adopting repository |
| [`CLAUDE.md`](CLAUDE.md), [`GEMINI.md`](GEMINI.md), [`CODEX.md`](CODEX.md), [`COPILOT.md`](COPILOT.md) | Thin tool-oriented adapters | The tool in use has its own discovery location |
| [`.github/`](.github/), [`.cursor/`](.cursor/) | Example integration locations containing real policy files | Setting up Copilot or Cursor |
| [`.agent/skills/`](.agent/skills/) | Reusable toolkit skills with references and checklists | A skill matches the current task |
| [`prompts/`](prompts/) | Task prompts for orchestration, research, verification, deduplication, quality review, knowledge-base construction, wish coding (许愿式编程), skill generation, multimodal work, audits, and maintenance | Starting a task |
| [`schemas/`](schemas/) | Machine-readable record schema | Recording or validating a resource |
| [`templates/`](templates/) | Blank structural templates, not filled demonstration records | Creating a record or changelog entry |
| [`adapters/`](adapters/) | Integration notes and compatibility guidance | Adapting to a specific tool |

## Fast start (about ten minutes)

1. **Understand the contract.** Read `AGENTS.md` once, end to end. It is short enough and it governs everything else.
2. **Pick your adoption path** (below). Do not adopt everything by default.
3. **Inspect the target repository.** List instruction files, manifests, CI configuration, and existing skills before changing anything.
4. **Create only what the project needs.** A canonical contract, one or two real project skills, and the prompts relevant to the current task.
5. **Validate.** Resolve links, parse JSON, check frontmatter, and confirm that commands quoted in skills actually exist in the build configuration.
6. **Report.** State what was added, what was deliberately not added, and what remains unverified.

## Adoption paths

### Path A: new repository with no agent instructions

- Add `AGENTS.md` as the canonical contract, adapted to the project's real stack.
- Add one vendor adapter only for the tool the team actually uses.
- Create at most three project-specific skills: architecture/navigation, build-test-release, and the single most error-prone domain workflow.
- Skip the prompt library unless the team also maintains a research corpus.

### Path B: existing repository with instructions

- Read the existing instructions first and compare them with this contract.
- Merge deliberately: keep local rules, import only the missing safeguards.
- Do not rename or duplicate existing instruction files.
- Extend existing skills rather than creating parallel ones.

### Path C: prompt and resource knowledge base

- Start from `prompts/02` through `prompts/07`: research, verify, deduplicate, evaluate, build, update.
- Use `schemas/prompt-record.schema.json` for every record.
- Keep original text, translations, summaries, and adaptations in separate fields or files.
- Never seed the library with invented example records.

## Recommended adoption steps (detailed)

1. Inspect the target repository and its working tree.
2. Read this toolkit's `AGENTS.md` and the prompt matching the task.
3. Inspect existing instruction files and skill directories in the target repository.
4. Read every file in each applicable skill directory.
5. Decide which toolkit rules are relevant and adapt them to the target project.
6. Create or update project-specific `.agent/skills/<skill-name>/` directories grounded in actual source files.
7. Validate paths, links, metadata, commands, and tests.
8. Report the exact files changed and any unverified assumptions.

## Prompt usage

Use prompts as task instructions, not as a substitute for repository reconnaissance. Select one primary prompt and add only the relevant supporting prompts. Avoid pasting every prompt into every task; excessive context can reduce focus. When the user requests a full audit or bootstrap, use the relevant audit and bootstrap prompts together.

Suggested pairings:

| Goal | Primary | Supporting |
|---|---|---|
| Bring a repo under agent governance | `01-project-context-bootstrap` | `13`, `14` |
| Build a prompt resource library | `02-global-prompt-research` | `03`, `04`, `05`, `06` |
| Update an existing library | `07-incremental-update` | `03`, `17` |
| Implement a software change | `08-wish-coding-workflow` | `01`, `18` |
| Author or repair project skills | `09-agent-skill-authoring` | `12`, `13`, `17` |
| Prepare a release | `18-release-readiness-and-reproducibility` | `11`, `17` |

## Skill usage contract

`SKILL.md` is the skill's entry point. The full skill consists of every file in its directory. Before applying a skill:

- read `SKILL.md` completely
- recursively enumerate files under that skill directory
- read every relevant supporting file
- resolve links and inspect scripts before execution
- disclose unreadable or missing supporting files

The rule is deliberately strict. Most practical failures in agent work come from partial context, not from missing rules.

## Directory map

```
.
├── AGENTS.md                 canonical contract
├── CLAUDE.md  GEMINI.md  CODEX.md  COPILOT.md
├── README.md  INSTALL.md  COMPATIBILITY.md  VALIDATION.md  MANIFEST.json
├── .agent/skills/            12 skills, each a complete directory
│   └── <skill-name>/
│       ├── SKILL.md          entry point
│       ├── references/       durable reference material
│       └── checklists/       repeatable validation steps
├── prompts/                  19 task prompts, numbered for orchestration order
├── schemas/                  prompt-record JSON Schema
├── templates/                blank record and changelog templates
├── adapters/                 integration guidance
├── .github/                  Copilot instructions
└── .cursor/rules/            Cursor rule example
```

## Quality and integrity rules

- Unknown values are written as unknown, not omitted or guessed.
- Publication, update, release, and retrieval dates are separate fields.
- Original, translated, summarized, and adapted content are labeled separately.
- Compatibility is either documented, tested, or unverified — never assumed.
- Commands in skills must be traceable to project configuration.
- No secrets, personal data, private endpoints, or fabricated test output.

## Scope and compatibility

This kit is portable Markdown-first guidance. It does not guarantee that every AI product automatically discovers every filename or skill directory. See `COMPATIBILITY.md` and verify the current official behavior of the exact client/version in use. When in doubt, load the relevant files manually into the agent's context rather than assuming discovery.

## Licensing note

This repository currently contains no `LICENSE` file. Do not redistribute or relicense the contents until the maintainer adds an explicit license. When adopting material into another project, verify that project's own license obligations first.

## Validation

See `VALIDATION.md` for the package-level checks and for the checks an adopting maintainer must run in the target environment.

## Integrity statement

This package intentionally contains operational instructions, schemas, and blank templates — not fabricated prompt records, fake project facts, or demonstration datasets. Populate a real knowledge base only from verified source research.

## Frequently asked questions

**Can I use these prompts with any model?** Yes, they are written model-agnostically. Model-specific parameters belong in the runtime, not in the prompt text.

**Do I have to adopt every skill?** No. Adopt none by default. Create or copy a skill only when the repository has a recurring workflow that the skill actually encodes.

**What if my tool does not read `.agent/skills/`?** Treat the directory as a portable source structure and copy or reference it from the tool's native location. Then verify discovery with a real request.

**What if a skill conflicts with my project rules?** Project rules win for project-specific behavior. Safety rules in `AGENTS.md` remain binding. Report the conflict instead of silently resolving it.

**Is a desk-review score a benchmark?** No. A rubric score describes prompt quality on stated criteria. It is not measured model performance, and it must never be presented as such.
