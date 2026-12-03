# CDK Pipelines & GitOps-driven Infrastructure Releases

> **Duration:** 60 minutes · **Level:** Advanced

## Learning outcomes

- Design a reviewable IaC pipeline with synth, diff, approval and promotion.
- Explain drift detection and rollback boundaries.
- Compare the bounded Terraform example without building a second stack.

## 60-minute learning plan

| Time | Activity | Output |
|---|---|---|
| 00–15 | Pipeline stages | Gate map |
| 15–35 | CDK/Terraform comparison | Decision note |
| 35–45 | Architecture drawing | GitOps flow |
| 45–55 | Verification | Risk review |
| 55–60 | Quiz | Score ≥ 4/5 |

## Safety, cost and cleanup

Pipelines can create persistent artifact buckets, roles, keys and build resources. Required work remains local. Optional bootstrap/deploy/destroy requires explicit account/Region checks, approvals, state/asset retention decisions and cleanup that does not remove shared governance artifacts.

## Focused concepts and trade-offs

GitOps makes Git changes the proposed source, but drift can originate outside Git. A safe pipeline records synthesized templates, diffs, approvals, deployed artifact identity and rollback status. The Terraform file is a comparison/plan exercise; CDK remains the repository's primary implementation.

## Required local hands-on

Review both IaC examples and write a five-stage pipeline plus a drift response. Identify what evidence is needed before apply and what must be preserved after rollback.

## Learner-owned architecture exercise

Draw Git → validation → synth/plan → review → environment promotion → drift/rollback loop; mark state, artifacts and approvals.

## Verification and expected evidence

Static review plus optional `cdk synth`/`terraform validate` when installed. No live pipeline or deployment result is claimed.

## Definition of done

Complete the pipeline, drift and rollback notes, drawing and quiz.

## Key takeaways

Infrastructure delivery needs the same evidence, least privilege and rollback discipline as application delivery.

## Official references

- [AWS CDK Pipelines](https://docs.aws.amazon.com/cdk/v2/guide/cdk-pipeline.html)
- [Terraform validate](https://developer.hashicorp.com/terraform/cli/commands/validate)

## Next lesson

[Day 46 — Well-Architected Framework](../../week-10-capstone/day-46/day-46-notes.md)
