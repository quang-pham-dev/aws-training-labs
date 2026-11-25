# Week 08 · Containers & CI/CD

> [Master Learning Hub](../../docs/README.md) · local-first container and delivery practice

## Objectives

- Build a small, reproducible NestJS container image with a multi-stage build.
- Understand ECR image immutability/scanning and ECS/Fargate task boundaries.
- Design ALB health checks and a CI pipeline that stops before cloud mutation by default.

## Daily lessons

| Day | Topic | Required evidence |
|---:|---|---|
| [36](./day-36/day-36-notes.md) | Production multi-stage Dockerfile for NestJS | Local Dockerfile review |
| [37](./day-37/day-37-notes.md) | ECR policies, scanning and immutability | Image supply-chain worksheet |
| [38](./day-38/day-38-notes.md) | ECS/Fargate tasks and roles | Task-definition boundary checklist |
| [39](./day-39/day-39-notes.md) | ALB routing and health checks | Failure-path worksheet |
| [40](./day-40/day-40-notes.md) | GitHub Actions test/build/push/deploy | Safe CI review |

## Guardrails

The required path uses local files only. Docker builds are optional local work; ECR pushes, ECS services, ALBs, NAT, logs and CI deployments can incur charges and require explicit account/role/Region/permission verification. Never place credentials in workflow files. The provided workflow runs tests/build steps; push and deploy jobs are opt-in and guarded by an explicit variable. Architecture diagrams remain learner-created.

## Definition of done

Read all five lessons, complete each local exercise and quiz (target 4/5), inspect the Dockerfile/workflow, record what local evidence cannot prove about ECR/ECS, and draw your own deployment architecture.

Next: [Week 09 · Infrastructure as Code](../week-09-iac/README.md)
