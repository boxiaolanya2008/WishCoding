# Release Gate

- [ ] Release scope and version policy confirmed.
- [ ] Working tree and intended changes reviewed.
- [ ] Required tests and quality checks executed.
- [ ] Known failures and skipped checks disclosed.
- [ ] Dependency and license posture reviewed.
- [ ] Secrets and local-only configuration excluded.
- [ ] Changelog and user-facing docs updated.
- [ ] Artifact contents and metadata inspected.
- [ ] Rollback/recovery approach understood where relevant.
- [ ] Publication, deployment, signing, and tagging separately authorized.

## Additional checks

- [ ] Version numbers are consistent across manifests and changelog.
- [ ] Lockfile changes are intentional and reviewed.
- [ ] Build output was produced from a clean or documented state.
- [ ] Package contents were listed and inspected, not assumed.
- [ ] Release notes describe user-visible changes, not internal churn.
- [ ] CI status matches local results, or differences are explained.
- [ ] No debug flags, local paths, or development credentials remain.
- [ ] Prior artifacts are not overwritten without authorization.

## Evidence to keep

```
Check: <name>
Command / method:
Result: pass / fail / not run
Notes:
```

## Stop conditions

- A required check failed and its cause is unknown.
- The artifact contains unexpected files.
- Authorization for publication is missing.
- The version does not match the intended release.
- Tests could not run and confidence depends on them.
