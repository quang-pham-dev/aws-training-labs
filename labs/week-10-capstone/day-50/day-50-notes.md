# Final Capstone Defense: Enterprise ERP Multi-AZ Production Architecture

> **Duration:** 90 minutes · **Level:** Advanced capstone

## Learning outcomes

- Defend a coherent ERP architecture from request to data recovery.
- Connect decisions to security, reliability, operations, cost and sustainability.
- State unknowns, evidence gaps, rollback and approval boundaries honestly.

## 90-minute defense plan

| Time | Activity | Output |
|---|---|---|
| 00–15 | Context and assumptions | Scope |
| 15–35 | Learner architecture | Your diagram |
| 35–50 | Failure/security questions | Answers |
| 50–65 | Cost/DR review | Models |
| 65–80 | Operations and evidence | Runbook |
| 80–90 | Quiz and defense rubric | Final score |

## Safety, cost and cleanup

This is a design defense. Do not deploy or claim production approval. Any later live proof needs separate security, budget, account, Region, legal, data and operations approval. Preserve audit/DR evidence and remove only dedicated training resources after an owner confirms dependencies.

## Required capstone submission

Create your own architecture drawing for the Vietnam-first ERP reference: users, edge, ingress, app tasks across two AZs, private database, object storage, identity, observability, backups, DR path and trust boundaries. Submit the three templates, an ADR/decision log, cost assumptions, RTO/RPO, threat mitigations, deployment/rollback plan and list of claims not yet verified.

## Defense rubric

- **Architecture integrity:** correct paths, boundaries and failure domains.
- **Security:** least privilege, tenant/data protection, audit and threat response.
- **Reliability/DR:** explicit RTO/RPO, backups, failover and tested recovery.
- **Operations:** signals, ownership, alarms, runbooks and rollback.
- **Cost:** measured assumptions, sensitivity and cleanup.
- **Communication:** trade-offs, unknowns and evidence are clear.

## Learner-owned architecture exercise

The final diagram is entirely yours. The repository supplies no completed capstone diagram.

## Verification and expected evidence

Pass the local rubric and quiz, then review every claim as design, local evidence or live evidence. No browser, AWS account, compliance or production readiness claim follows automatically from this lesson.

## Definition of done

Complete the defense packet, drawing, templates, rubric and quiz; record the next experiment rather than hiding unknowns.

## Key takeaways

A production architecture is a set of tested decisions, owners and evidence—not a collection of service icons.

## Official references

- [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html)
- [AWS architecture center](https://aws.amazon.com/architecture/)

## Next lesson

Return to the [Master Learning Hub](../../../docs/README.md).
