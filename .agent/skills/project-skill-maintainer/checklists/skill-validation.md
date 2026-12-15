# Skill Validation Checklist

- [ ] Directory name is lowercase kebab-case.
- [ ] `SKILL.md` exists and has valid `name`/`description` frontmatter.
- [ ] Use triggers and non-use conditions are clear.
- [ ] Workflow is actionable and ordered.
- [ ] Project claims are verified against current files.
- [ ] Commands and prerequisites are verified.
- [ ] Supporting files are purposeful and linked.
- [ ] Every nested file has been enumerated and reviewed.
- [ ] Links resolve and no circular dependency is introduced.
- [ ] No orphan files, secrets, private data, or synthetic demo records.
- [ ] No conflict with root or nested instructions.
- [ ] Existing user-authored skill content is preserved.

## Structural checks

- [ ] Directory contains only files listed or explained by the entry point.
- [ ] No empty directories.
- [ ] No duplicate content across skills.
- [ ] File names are stable and descriptive.

## Content checks

- [ ] The workflow can be executed by someone who has the repository open.
- [ ] Failure modes include recovery steps.
- [ ] Completion criteria are observable.
- [ ] Security and approval boundaries are stated.

## Evidence record

```
Skill:
Files checked: <n>
Links resolved: <n>/<n>
Commands verified: <n>/<n>
Claims checked against: <files>
Findings:
Verdict: valid / needs changes / stale
```
