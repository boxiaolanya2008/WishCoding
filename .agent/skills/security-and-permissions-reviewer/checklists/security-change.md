# Security Change Checklist

- [ ] Trust boundaries and threat model reviewed.
- [ ] Authentication and authorization remain enforced.
- [ ] Inputs are validated at the correct boundary.
- [ ] Secrets are not hardcoded, logged, or committed.
- [ ] Sensitive data collection and retention are minimized.
- [ ] External content is treated as untrusted.
- [ ] Permissions follow least privilege.
- [ ] Negative and abuse-case tests are considered.
- [ ] Security-relevant docs and operational controls are updated.

## Authorization specifics

- [ ] Object-level checks exist where users can reference identifiers.
- [ ] Denial paths fail closed.
- [ ] Permission checks are not duplicated inconsistently across layers.
- [ ] Admin or elevated paths require explicit authorization.

## Data specifics

- [ ] Transport is protected where the project requires it.
- [ ] Stored sensitive fields are encrypted or hashed as the project intends.
- [ ] Logs exclude tokens, passwords, session identifiers, and personal data.
- [ ] Retention and deletion behavior is unchanged or intentionally updated.

## Supply chain

- [ ] New dependencies are justified, pinned, and licensed.
- [ ] CI permissions are minimal.
- [ ] Build inputs are not taken from untrusted locations without verification.

## Verification

- [ ] Security-relevant tests were run or their absence is stated.
- [ ] The change was reviewed with the threat model in mind, not only the diff.
