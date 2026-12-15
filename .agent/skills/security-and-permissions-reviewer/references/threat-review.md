# Threat Review Method

Identify assets, actors, entry points, trust boundaries, data flows, and security assumptions. Consider:

- authentication and session lifecycle
- authorization and object-level access control
- input validation and output encoding
- secrets and cryptographic material
- local/remote storage and transport
- logging, telemetry, and data retention
- dependency and build pipeline integrity
- privilege escalation and confused-deputy risks
- untrusted content and prompt injection
- recovery, revocation, and auditability

Tie each finding to code/configuration evidence and describe impact, likelihood, and mitigation. Avoid speculative vulnerability claims.

## Asset inventory

| Asset | Where it lives | Who may access | Impact if exposed |
|---|---|---|---|
| Credentials | | | |
| User data | | | |
| Session state | | | |
| Build artifacts | | | |
| Agent tool access | | | |

## Trust boundaries

Draw the boundaries between: user input and application; application and data store; application and external services; agent and tools; CI and production. A change that moves data across a boundary needs review.

## Entry-point review

For each entry point, check:

- who can call it;
- what input is accepted and validated;
- what authorization applies at the object level, not just the route level;
- what is logged and what must never be logged;
- what happens on denial or malformed input.

## Finding format

```
ID:
Title:
Asset:
Threat:
Evidence:
Impact:
Likelihood:
Mitigation:
Residual risk:
```

## Severity guidance

| Severity | Meaning |
|---|---|
| Critical | Direct exposure, loss, or takeover; fix before release |
| High | Likely exploitation with material impact |
| Medium | Requires conditions or limited impact |
| Low | Defense-in-depth or hygiene |

## Review boundaries

- Do not perform external scanning or exploitation without authorization.
- Do not print secrets to prove a finding; redact.
- Do not weaken controls to demonstrate behavior.
- Distinguish confirmed issues from hypotheses, and label assumptions.
