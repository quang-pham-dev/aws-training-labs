# Capstone Threat Model Template

Use synthetic data. This is a design worksheet, not a penetration test, Security Hub result or compliance approval.

| ID | Asset/data | Actor | Trust boundary | STRIDE threat | Preconditions | Severity | Mitigation | Evidence/test | Owner/status |
|---|---|---|---|---|---|---|---|---|---|
| T-001 | Invoice object | Tenant user | Upload/API | Tampering | Signed upload abused | High | Private bucket, content checks, authorization | Policy and negative test | |
| T-002 | Session | Attacker | Public ingress | Spoofing | Credential theft | High | MFA, short-lived access, revocation | Auth tests | |
| T-003 | Audit event | Operator | Audit boundary | Repudiation | Logs altered/deleted | Medium | Restricted trail/log access and retention | Restore/audit review | |

Add assets, flows, assumptions, residual risk, owner and review date. Do not include secrets, account IDs or real personal data.
