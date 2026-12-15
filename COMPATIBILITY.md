# Compatibility and Portability

## Portable baseline

Markdown files and ordinary directory structures are broadly readable by humans and LLMs when supplied as context. This is content portability, not automatic discovery.

Portability means three concrete things:

1. Any agent or human that can read files can read these documents, provided they are given access.
2. The formats are plain text and standard JSON; no proprietary tooling is required to inspect them.
3. The directory layout is stable enough that an adapter can map it to a native location without rewriting content.

Portability does not mean that an agent will find these files on its own, apply precedence rules the same way, or interpret frontmatter as executable metadata.

## Instruction files

Different products and client surfaces use different instruction filenames, precedence rules, and loading behavior. A filename such as `CLAUDE.md`, `GEMINI.md`, `CODEX.md`, `COPILOT.md`, or `AGENTS.md` must not be assumed to load in every product. Verify current official documentation for the exact product, client, and version.

| Surface | Native location (verify before relying on it) | This kit's pointer |
|---|---|---|
| Claude Code | `CLAUDE.md`, `CLAUDE.local.md`, `.claude/` | [`CLAUDE.md`](CLAUDE.md) |
| Gemini surfaces | `GEMINI.md`, local variants, `.gemini/` | [`GEMINI.md`](GEMINI.md) |
| Codex | `AGENTS.md` hierarchy and Codex configuration | [`CODEX.md`](CODEX.md) |
| GitHub Copilot | `.github/copilot-instructions.md`, path-scoped instructions | [`COPILOT.md`](COPILOT.md), [`.github/copilot-instructions.md`](.github/copilot-instructions.md) |
| Cursor | `.cursor/rules/*.mdc` | [`.cursor/rules/project.mdc`](.cursor/rules/project.mdc) |
| Other agents | Usually a documented project instruction filename | [`AGENTS.md`](AGENTS.md) plus manual loading |

The table records where a filename convention is commonly used. It is not a guarantee of current behavior; products change. Confirm in the product's own documentation and with a small real test.

## Skills

The canonical layout used here is `.agent/skills/<skill-name>/SKILL.md` with optional supporting files. Some agent environments may support different skill roots, metadata, activation rules, or packaging conventions. Treat this directory as the portable source structure unless a target tool documents another native layout.

Common variations to check:

- Skill root path and required directory nesting.
- Whether frontmatter must contain additional fields such as version, license, or allowed tools.
- Whether skills are activated by description matching, explicit invocation, or both.
- Whether supporting files are included automatically or must be referenced.
- Whether the tool enforces size limits on skill content.

## Complete-directory semantics

A skill is the whole directory. A consumer must read `SKILL.md`, recursively enumerate the directory, and read its supporting references, checklists, schemas, policies, and other relevant files. Loading only the entry point may omit important requirements.

This matters more when skills are native. A tool that loads only `SKILL.md` gives the impression that the skill was applied while silently omitting approval gates or migration checklists stored beside it.

## Adaptation procedure

1. Identify the exact product/client/version.
2. Consult its current official instructions and skill documentation.
3. Map canonical files to native discovery locations.
4. Preserve one canonical policy where possible and keep adapters thin.
5. Test actual discovery in the target environment.
6. Document unsupported features and manual context-loading steps.

### Adaptation worksheet

| Question | Answer to record |
|---|---|
| Product and version | |
| Instruction file the product actually reads | |
| Precedence between root and nested instructions | |
| Skill root the product reads | |
| Whether the product loads supporting skill files | |
| What you tested and the observed result | |
| Fallback when discovery fails | |

## Verification log

Record tests rather than expectations:

```
Date:
Product / client / version:
File or directory under test:
Expected behavior (documentation):
Observed behavior (actual request):
Result: discovered / partially discovered / not discovered
Notes:
```

## No blanket guarantee

This kit does not claim universal automatic compatibility. It aims for universal human/LLM readability and provides a clear adaptation process.
