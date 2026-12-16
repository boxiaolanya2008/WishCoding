# Repository Engineering Loop

Read applicable instructions, inspect the working tree, map relevant modules and call sites, identify verified commands, define acceptance criteria, implement a minimal coherent change, add regression tests, execute available checks, inspect the diff, and report evidence. Preserve unrelated user changes. Never claim unexecuted tests passed.

## Loop stages

### 1. Orient

- Read the instruction files that govern the target paths.
- Check the working tree for uncommitted or untracked changes.
- Identify the project type and the canonical build/test files.
- Note verified commands; do not carry commands from another project.

### 2. Locate

- Find the entry point for the behavior.
- Trace the call path to the module you will edit.
- Read the tests that already cover this area.
- Identify consumers of any interface you touch.

### 3. Define

Write acceptance criteria that can be observed:

```
Given <input or state>
When <action>
Then <observable result>
```

Include non-functional constraints only when they are part of the request or the project's guarantees.

### 4. Change

- Make the smallest coherent edit.
- Follow local naming, error handling, logging, and formatting.
- Do not refactor adjacent code unless the task requires it.
- Keep the change reviewable in one pass.

### 5. Test

- Add a regression test for the changed behavior.
- Cover boundaries and failure paths the project already tests.
- Do not weaken or delete an existing test to make a change pass.

### 6. Verify

Run in increasing cost order:

1. Focused test for the touched behavior.
2. Related module tests.
3. Type check, lint, and build where defined.
4. Broader suite when practical.

Record the exact command and result.

### 7. Review

- Read the full diff.
- Look for accidental edits, debug output, secrets, generated files, and unrelated formatting.
- Confirm the change matches the acceptance criteria.

### 8. Report

State behavior changed, files changed, checks run, results, and what remains unverified.

## Loop failure conditions

Stop and report when:

- the requirement is ambiguous in a way that changes behavior;
- tests cannot run and the reason matters for confidence;
- the change would require an unrelated refactor;
- the diff grows beyond the requested scope;
- a security boundary would be weakened.

## Evidence standard

A claim in the report must fall into one of these categories: executed and observed, inspected in source, or explicitly unverified. Never blur them.
