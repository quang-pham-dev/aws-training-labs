# Provisioning Multi-AZ VPC & Database using CDK

> **Duration:** 60 minutes · **Level:** Intermediate

## Learning outcomes

- Read a CDK Multi-AZ network/database design and its implicit cost.
- Identify subnet, security-group and database placement decisions.
- Separate synth evidence from deployment/failover evidence.

## 60-minute learning plan

| Time | Activity | Output |
|---|---|---|
| 00–15 | Network resources | Dependency map |
| 15–35 | CDK review | Risk list |
| 35–45 | Architecture drawing | Learner diagram |
| 45–55 | Verification | Synth checklist |
| 55–60 | Quiz | Score ≥ 4/5 |

## Safety, cost and cleanup

The sample is intentionally small and does not deploy by default. VPC NAT, RDS, logs, public IPs and cross-AZ traffic can cost money. Optional deployment requires current pricing, quotas, account/Region/role confirmation, budget and a tested cleanup/backup plan.

## Focused concepts and trade-offs

Multi-AZ subnet placement improves fault isolation; it does not replace backups or DR. Security groups should express least-privilege paths. RDS subnet groups, encryption and backup retention are policy decisions, not incidental defaults. A synth proves template generation, not database readiness or failover.

## Required local hands-on

Review the CDK stack and write expected resources, dependencies, deletion policy questions and two costs to validate. Do not deploy.

## Learner-owned architecture exercise

Draw two AZs, public/private subnets, routes, application tasks and a private database; mark backup, KMS, SG and failure domains.

## Verification and expected evidence

Run `cdk synth` only when the CDK CLI/dependencies are already available; otherwise use TypeScript/static inspection. Never claim live VPC/RDS evidence.

## Definition of done

Complete the resource review, drawing, quiz and cost/backup worksheet.

## Key takeaways

Network and database resilience are explicit design choices with cost and recovery consequences.

## Official references

- [CDK VPC](https://docs.aws.amazon.com/cdk/api/v2/docs/aws-cdk-lib.aws_ec2.Vpc.html)
- [RDS Multi-AZ](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.html)

## Next lesson

[Day 44 — Multi-environment deployments](../day-44/day-44-notes.md)
