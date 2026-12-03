# IaC Paradigms: Declarative vs. Imperative (Terraform vs. CDK)

> **Duration:** 60 minutes · **Level:** Intermediate

## Learning outcomes

- Explain desired-state planning, imperative sequencing and drift.
- Choose CDK or Terraform for a bounded team problem without treating tooling as magic.
- Identify what local plan/synth output cannot prove.

## 60-minute learning plan

| Time | Activity | Output |
|---|---|---|
| 00–15 | Paradigms | Comparison table |
| 15–35 | Local plan thought experiment | Change set |
| 35–45 | Architecture drawing | Learner sketch |
| 45–55 | Verification | Evidence limits |
| 55–60 | Quiz | Score ≥ 4/5 |

## Safety, cost and cleanup

Required work is local and no AWS resource is created. State files, plan artifacts, remote backends and deployments may expose data or cost money. Never commit state secrets. Optional apply/destroy must verify account, Region, state lock, approval and dedicated-resource cleanup.

## Focused concepts and trade-offs

Declarative tools compare desired configuration with observed state; CDK uses TypeScript to produce CloudFormation templates. Imperative scripts can express algorithms but need careful idempotency and rollback. A plan/synth is not a successful deployment, and drift may exist outside the local source tree.

## Required local hands-on

Compare `cdk/erp-network-stack.ts` and `terraform-comparison/main.tf`. Record three equivalent concepts, two state/drift differences and one reason to keep CDK primary for this repository. Do not run apply.

## Learner-owned architecture exercise

Draw source, synth/plan, state, approval and deployment boundaries; mark where credentials and state must not enter Git.

## Verification and expected evidence

Static files and optional tool validation are local evidence only; they do not prove CloudFormation/Terraform API access, quotas or resource health.

## Definition of done

Complete the comparison, drawing, quiz and cost/cleanup worksheet.

## Key takeaways

IaC makes change reviewable, not automatically safe; state, drift and permissions remain operational concerns.

## Official references

- [AWS CDK concepts](https://docs.aws.amazon.com/cdk/v2/guide/core_concepts.html)
- [Terraform plan](https://developer.hashicorp.com/terraform/cli/commands/plan)

## Next lesson

[Day 42 — CDK stacks and constructs](../day-42/day-42-notes.md)
