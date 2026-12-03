# Week 09 · Infrastructure as Code

> [Master Learning Hub](../../docs/README.md) · CDK-primary, local-first IaC practice

## Objectives

- Compare declarative Terraform planning with imperative programming and CDK synthesis.
- Build a small CDK TypeScript reference that can be synthesized without deploying.
- Model environments, parameters, pipelines and drift review safely.

## Daily lessons

| Day | Topic |
|---:|---|
| [41](./day-41/day-41-notes.md) | IaC paradigms: Terraform vs CDK |
| [42](./day-42/day-42-notes.md) | CDK stacks, constructs and context |
| [43](./day-43/day-43-notes.md) | Multi-AZ VPC and database with CDK |
| [44](./day-44/day-44-notes.md) | Multi-environment releases and Parameter Store |
| [45](./day-45/day-45-notes.md) | CDK Pipelines and GitOps |

CDK is the primary implementation; `terraform-comparison/main.tf` is a bounded comparison, not a second production-equivalent stack. `cdk synth`, `terraform validate` and static review are safe evidence; deploy/destroy require explicit account, Region, budget, approval and cleanup checks. Architecture diagrams remain learner-created.

Next: [Week 10 · Capstone](../week-10-capstone/README.md)
