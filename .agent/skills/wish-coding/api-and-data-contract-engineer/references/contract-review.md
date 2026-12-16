# Contract Review Method

For each contract, identify:

- canonical schema or interface
- producer and consumer locations
- field types, optionality, defaults, nullability, and validation
- error semantics and status behavior
- serialization/version negotiation
- authentication and authorization requirements
- backward/forward compatibility guarantees
- deprecation and migration process

Compare implementation and documentation. Report divergence rather than assuming one is correct; determine the source of truth from project policy and maintainers.

## Review sequence

1. **Locate the definition** — schema file, type definition, interface, OpenAPI document, protobuf, database migration, or generated client. Record which is authoritative.
2. **Map producers** — where values are created or validated. Note defaults and coercion.
3. **Map consumers** — search imports, routes, clients, queue subscribers, and stored data readers.
4. **Check the edges** — null, empty, maximum size, encoding, time zone, numeric precision.
5. **Check errors** — status codes, error bodies, retry semantics, partial failure.
6. **Check auth** — who may call, at which scope, and what happens on denial.
7. **Check versioning** — how an old client behaves against a new server and vice versa.
8. **Check docs alignment** — divergence is a finding, not a footnote.

## Compatibility matrix

| Producer | Consumer | Expected result |
|---|---|---|
| New | New | Full behavior |
| New | Old | Backward compatibility required |
| Old | New | Forward compatibility or explicit rejection |

## Common breakages

- Adding a required field without a default.
- Changing a field's meaning while keeping its name.
- Reusing an enum value for a different purpose.
- Changing error codes that clients branch on.
- Altering pagination or ordering semantics.
- Changing null-vs-absent behavior.

## Evidence format

```
Contract:
Authoritative definition:
Producers:
Consumers:
Compatibility promise:
Divergences found:
Tests covering the contract:
Open risks:
```
