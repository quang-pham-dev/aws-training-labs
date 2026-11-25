# Disaster Recovery Strategies: Backup & Restore vs. Pilot Light vs. Active-Active

> **Duration:** 60 minutes · **Level:** Advanced

## Learning outcomes

- Compare RTO/RPO, cost and operational complexity across DR strategies.
- Identify data replication, failover and failback assumptions.
- Write a testable recovery sequence without running it against AWS.

## 60-minute learning plan

| Time | Activity | Output |
|---|---|---|
| 00–15 | DR strategies | Comparison |
| 15–35 | ERP scenarios | RTO/RPO choice |
| 35–45 | Architecture drawing | Recovery path |
| 45–55 | Verification | Runbook draft |
| 55–60 | Quiz | Score ≥ 4/5 |

## Safety, cost and cleanup

Backups, replicas, standby compute, cross-Region transfer and test environments may incur charges. Required work is synthetic. Optional failover must have explicit ownership, approval, current contacts and a cleanup/failback plan; do not delete recovery evidence.

## Focused concepts and trade-offs

Backup and restore is cheaper but has longer recovery. Pilot light keeps core data or minimal services ready. Active-active lowers recovery time at the cost of coordination, replication and conflict complexity. A Multi-AZ standby is not automatically regional DR.

## Required local hands-on

For deletion/corruption, AZ failure and Region outage, choose a strategy, RTO/RPO, data source of truth, validation step, failback trigger and owner.

## Learner-owned architecture exercise

Draw primary, recovery Region, data replication, DNS/traffic switch, operators and validation gates; label assumptions.

## Verification and expected evidence

The required output is a runbook draft and scenario table; it does not prove backup restoration, replication health or DNS failover.

## Definition of done

Complete three scenarios, drawing and quiz.

## Key takeaways

DR is a tested operating capability with explicit data and ownership assumptions.

## Official references

- [AWS disaster recovery strategies](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html)

## Next lesson

[Day 48 — Threat modeling](../day-48/day-48-notes.md)
