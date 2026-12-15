# Project Onboarding Documentation for Humans and LLMs

> **Paradigm — Wish Coding (许愿式编程)**: Onboarding lets humans and agents begin fulfilling wishes in a repository safely from day one.

Create onboarding material from repository evidence, not assumptions. Explain what the project does, supported platforms, prerequisites, architecture, module boundaries, authoritative configuration, build/test workflows, contribution rules, and where to find domain knowledge.

## Goals

- A new human can run the project and make a first safe change.
- A new agent can identify the authoritative files for a task without guessing.
- Both can tell what requires maintainer approval.

## Audience split

| Audience | Needs | Avoid |
|---|---|---|
| Human contributor | Setup, first change, debugging paths, review rules | Long policy restatements |
| LLM agent | Instruction hierarchy, skill locations, verified commands, file map | Implicit context and folklore |

## Document structure

### 1. What the project is

One paragraph: problem, primary users, main components. Link to the canonical instruction file.

### 2. Prerequisites

Exact runtimes and versions from configuration files, not memory. Note platform-specific requirements.

### 3. Setup

Commands with working directory and expected observable result. Include how to verify success and how to undo a failed setup.

### 4. Architecture

Module boundaries, dependency direction, entry points, and the source-of-truth files for configuration, schema, and domain rules. Prefer a short map plus links.

### 5. Workflows

For each common task: what to change, which files, which checks, and what indicates success.

### 6. Testing

Test types, how to run focused tests, how to run the full suite, and known slow or flaky areas (labeled as such only with evidence).

### 7. Failure diagnosis

Common errors, their usual cause, and the first diagnostic step.

### 8. Agent context

Instruction hierarchy, skill discovery root, the complete-directory reading rule, and how to verify commands rather than trusting copied ones.

### 9. Contribution rules

Branching, review, commit conventions, and approval boundaries.

### 10. Domain knowledge

Where business rules live, and which files are authoritative.

## For LLM agents, make the context navigable: identify instruction hierarchy, skill discovery locations, which skill directories apply to which tasks, and the requirement to read all files within an applicable skill directory. Explain how to verify commands and avoid stale copied instructions.

## For human contributors, prioritize setup prerequisites, safe first changes, debugging entry points, code review expectations, and escalation boundaries. Avoid duplicating long policy sections; link to canonical sources. No fictitious setup success or demonstration data.

## Validation

- [ ] Every command was executed or is labeled unverified.
- [ ] Every path exists.
- [ ] Every link resolves.
- [ ] The first-change walkthrough is complete and safe.
- [ ] No invented architecture or behavior.
- [ ] Unknowns are stated.
