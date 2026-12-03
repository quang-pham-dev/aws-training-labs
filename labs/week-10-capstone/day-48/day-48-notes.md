# Threat Modeling & Security Posture Review (STRIDE / AWS Security Hub)

> **Duration:** 60 minutes · **Level:** Advanced

## Learning outcomes

- Map assets, trust boundaries, actors and STRIDE abuse cases.
- Turn a finding into a prioritized mitigation and verification.
- Distinguish a local threat model from a live Security Hub posture.

## 60-minute learning plan

| Time | Activity | Output |
|---|---|---|
| 00–15 | Assets and boundaries | Threat map |
| 15–35 | STRIDE review | Findings |
| 35–45 | Architecture drawing | Learner diagram |
| 45–55 | Verification | Mitigation plan |
| 55–60 | Quiz | Score ≥ 4/5 |

## Safety, cost and cleanup

Use synthetic identities and data. Security Hub, CloudTrail, Config, GuardDuty and log storage may incur charges and produce sensitive findings. Optional live review needs account/Region/permission/retention approval; never publish finding details or disable shared controls during cleanup.

## Focused concepts and trade-offs

STRIDE prompts spoofing, tampering, repudiation, information disclosure, denial of service and elevation of privilege. Risk is contextual: an exposed endpoint, weak tenant boundary and missing audit event need different evidence and controls. Security Hub aggregates posture findings; it does not replace threat modeling or ownership.

## Required local hands-on

Fill the threat template for login, invoice upload, worker event, database and operator access. Assign severity, preconditions, mitigation, evidence and owner.

## Learner-owned architecture exercise

Draw all trust boundaries and data flows, then mark each STRIDE threat on your own diagram.

## Verification and expected evidence

The local model verifies reasoning only; it is not a Security Hub result, penetration test or compliance attestation.

## Definition of done

Complete five threats, drawing, mitigations and quiz.

## Key takeaways

Threat modeling makes security assumptions explicit and testable before incidents force discovery.

## Official references

- [AWS Security Hub](https://docs.aws.amazon.com/securityhub/latest/userguide/what-is-securityhub.html)
- [STRIDE](https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool-threats)

## Next lesson

[Day 49 — Cost optimization](../day-49/day-49-notes.md)
