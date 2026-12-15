# Documentation Engineering and Maintenance

> **Paradigm — Wish Coding (许愿式编程)**: Documentation is how a project states its deliverable wishes: what it does, how to run it, and what requires approval.

Treat documentation as part of the product's maintainable interface. First inspect existing docs, source code, generated documentation settings, terminology, and release conventions.

## Working principles

- Document what the system does, not what the author wishes it did.
- Every example must be runnable or clearly labeled as illustrative.
- Prefer links to source-of-truth files over copies of volatile details.
- Keep normative rules separate from explanation: readers need to know which sentences are binding.
- State applicability: version, platform, or configuration where behavior differs.

## Before writing

- Read the existing README, contribution guide, and docs index.
- Identify the documentation generator, if any, and its conventions.
- List terms used by the project and use them consistently.
- Find where setup, configuration, and commands are actually defined.

## What to document

Document actual behavior, architecture, interfaces, setup, verified workflows, failure modes, security boundaries, and maintenance procedures. Keep normative rules separate from explanatory rationale. Link to source-of-truth files rather than duplicating volatile details. Include version or applicability scope when behavior changes across releases.

Suggested structure for a project page:

1. Purpose and audience.
2. Prerequisites and supported environments.
3. Setup, with verified commands.
4. Architecture and module boundaries.
5. Common workflows, step by step.
6. Configuration reference, linked to schema or defaults.
7. Failure modes and diagnosis.
8. Security and permission boundaries.
9. Contribution and review expectations.
10. Maintenance: how to keep this page current.

## For changes, update all affected documentation and navigation.

Validate internal links, code/command accuracy, headings, frontmatter, and consistency with implementation. Do not invent screenshots, test results, environment variables, API behavior, or demo records. Flag undocumented behavior rather than guessing.

## Verification checklist

- [ ] Every command was run or is labeled unverified.
- [ ] Every path referenced exists.
- [ ] Internal links resolve.
- [ ] Headings and anchors are consistent.
- [ ] Code snippets match the current API.
- [ ] Terms match the project glossary.
- [ ] Version-specific statements are scoped.
- [ ] No placeholder presented as fact.

## Maintenance

- Record documentation impact in the change or pull request.
- Update the index and navigation when adding pages.
- Remove or mark superseded pages rather than leaving contradictions.
- Re-check commands after dependency or tool updates.

## Anti-patterns

- Writing aspirational docs for features that do not exist.
- Copying setup commands from a different stack.
- Screenshots with no indication of version or date.
- A "quick start" that cannot be executed on a clean machine.
- Duplicating API reference content that will drift from generated docs.
