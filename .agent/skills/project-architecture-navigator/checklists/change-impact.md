# Change Impact Checklist

- [ ] Target behavior and acceptance criteria are explicit.
- [ ] Entry points and all relevant call sites are identified.
- [ ] Public interfaces and compatibility constraints are checked.
- [ ] Dependency direction and module ownership are respected.
- [ ] Data/state migrations and persistence effects are considered.
- [ ] Tests cover the changed behavior and regression boundaries.
- [ ] Documentation and skills affected by the change are updated.
- [ ] No unrelated modules or user changes were modified.

## Impact dimensions

| Dimension | Questions |
|---|---|
| Runtime | Which paths execute this code? |
| Public API | Do external consumers depend on the shape? |
| Data | Does stored data or its format change? |
| Platform | Are there OS, device, or version differences? |
| Performance | Does the change add work on a hot path? |
| Security | Does it change trust boundaries or permissions? |
| Operations | Does it affect deployment, config, or observability? |
| Users | Is a visible behavior different? |

## Scope control

- Prefer the narrowest change that satisfies the criteria.
- If the impact list grows, pause and confirm scope before continuing.
- Record intentionally untouched areas so reviewers know they were considered.

## Evidence

For each affected area, note the file or trace that proves the impact. An unchecked box is a known gap, not a pass.
