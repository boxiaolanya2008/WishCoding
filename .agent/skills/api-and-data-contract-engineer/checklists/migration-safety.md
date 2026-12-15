# Migration Safety Checklist

- [ ] Existing data shape and volume are understood.
- [ ] Migration is deterministic and idempotent where feasible.
- [ ] Backup and recovery expectations are documented.
- [ ] Locking, downtime, and transaction behavior are considered.
- [ ] Old and new application versions' compatibility is assessed.
- [ ] Rollback or forward-fix strategy is defined.
- [ ] Sensitive data handling and access controls remain intact.
- [ ] Migration tests cover empty, typical, and boundary states without synthetic production records.

## Additional checks

- [ ] The migration runs in a transaction where the database supports it, or the partial-failure state is documented.
- [ ] Long-running operations have a plan for production-sized data.
- [ ] Index creation or backfill does not block critical queries.
- [ ] The migration is safe to run twice, or guarding logic is explained.
- [ ] Application code handles both pre- and post-migration shapes during rollout.
- [ ] Defaults are explicit; absent values do not silently become wrong values.
- [ ] Data validation runs before and after where practical.
- [ ] Logs do not expose migrated sensitive fields.

## Rollout order

1. Deploy backward-compatible application changes.
2. Run the schema migration.
3. Backfill data, if needed.
4. Switch reads or writes.
5. Remove obsolete paths in a later release.

Each step should be independently deployable and observable.

## Rollback questions

- Can the schema change be reversed without data loss?
- If not, what is the forward-fix path?
- Who decides to abort, and based on what signal?
- Does rollback leave mixed-version data that the old code can read?

## Evidence

Record the migration file or command, the environment tested, the data volume used, and the observed outcome. An untested migration is a plan, not a verified change.
