# Complete Entity Audit Checklist

Record evidence for each applicable item. Use `N/A` only with a reason. Do not treat missing evidence as a pass.

## Product contract

- [ ] Original wish and scope are recorded.
- [ ] In-scope capabilities have unique identifiers and acceptance checks.
- [ ] Assumptions/defaults are visible and their sources or rationale are recorded.
- [ ] Deferred/out-of-scope items are named.

## Usable delivery

- [ ] Clean/documented setup reaches a runnable state.
- [ ] Primary user workflow completes end to end.
- [ ] Important error paths give actionable results and do not silently corrupt state.
- [ ] Persisted state and restart/resume behavior match the product contract, when applicable.
- [ ] User-facing documentation explains setup, operation, limitations, and recovery.

## Verification

- [ ] Every mandatory acceptance check is `PASS` with command or inspection evidence.
- [ ] Security, API/data contract, UI/accessibility, and release reviews ran when applicable.
- [ ] No mandatory requirement remains `UNVERIFIED`.
- [ ] Reference parity is reported as passed in-scope checks / total in-scope checks.
- [ ] Final verdict is `COMPLETE`, `PARTIAL`, or `BLOCKED`, with named evidence and gaps.