# Package Validation Record

## Scope

This file describes validation criteria for the toolkit package itself. It does not claim that every target AI product has been integration-tested.

Validation has two layers:

1. **Package-level checks** — can be performed on this directory without any AI product.
2. **Target-environment checks** — require the adopting maintainer to test the exact client and version in use.

## Required checks

- Archive contains the intended root directory and all documented files.
- Every prompt file is Markdown-readable and has a clear objective and execution contract.
- Every skill has `SKILL.md` with `name` and `description` metadata.
- Every supporting skill file is linked or explained by its entry point.
- Every internal Markdown link resolves.
- JSON schemas parse.
- Manifest counts and file inventory match the archive.
- No secrets, local caches, or synthetic demonstration records are included.
- Compatibility statements distinguish portability from automatic discovery.

## Package-level procedure

### 1. Inventory

- Enumerate every file in the package.
- Compare the result against `MANIFEST.json` `inventory` and `counts`.
- Record any file present but unlisted, or listed but missing.

### 2. Markdown structure

- Open every `.md` file.
- Confirm it has a meaningful title and a body that serves its stated purpose.
- Confirm frontmatter, where present, parses as YAML with `name` and `description`.
- Confirm no file contains an unfilled placeholder presented as fact.

### 3. Links

- Extract relative links from every Markdown file.
- Resolve each path against the file's own directory.
- Anchor fragments, if used, must match an existing heading.
- Report unresolved links with the source file and target path.

### 4. JSON

- Parse `MANIFEST.json` and `schemas/*.json` with a standard JSON parser.
- Validate the schema against the JSON Schema meta-schema where tooling permits.
- Confirm the manifest's field types match its own documented structure.

### 5. Content integrity

- No fabricated records, benchmark scores, licenses, or compatibility claims.
- Dates are represented separately where the template requires it.
- Unknown values are explicit rather than invented.
- No secrets, tokens, private endpoints, or personal data.

### 6. Skill completeness

- Every skill directory contains `SKILL.md`.
- Every supporting file is reachable from the entry point.
- No orphaned files.
- No circular support-file references that prevent complete reading.

## Example commands (adapt to the local environment)

These illustrate the kind of check to run; they are not executed by this package:

```bash
# JSON parse
python -m json.tool MANIFEST.json > /dev/null
python -m json.tool schemas/prompt-record.schema.json > /dev/null

# Relative Markdown link scan (illustrative)
grep -RohE '\]\([^)#]+' --include='*.md' . | sed 's/^](//'
```

Any command quoted in a skill or document must be traceable to project configuration before it is treated as verified.

## Validation record template

```
Date:
Validator:
Package version / commit:
Files checked:
Inventory result:
Link result:
JSON result:
Skill completeness result:
Secrets / synthetic data scan:
Unresolved issues:
```

## Target-environment checks

A maintainer adopting this kit must separately verify discovery and execution in each exact AI product/client/version. This package does not claim those integration tests have been performed.

Minimum target checks:

- Does the tool read the instruction file the kit tells it to read?
- Does precedence match what `COMPATIBILITY.md` describes for that product?
- Does the tool load supporting skill files, or only `SKILL.md`?
- Do quoted commands run successfully in the target environment?
- Does the tool respect approval boundaries and refuse unsafe actions?

Record the result per product and version; do not generalize from one test.
