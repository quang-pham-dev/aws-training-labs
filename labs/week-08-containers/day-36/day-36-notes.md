# Production Multi-Stage Dockerfile for NestJS

> **Duration:** 60 minutes · **Level:** Intermediate

## Learning outcomes

- Explain builder/runtime separation, dependency ownership and non-root execution.
- Review a Dockerfile for reproducibility, small attack surface and graceful shutdown.
- Distinguish a local image build from a deployed service.

## 60-minute learning plan

| Time | Activity | Output |
|---|---|---|
| 00–15 | Image layers and runtime boundary | Layer review |
| 15–35 | Dockerfile exercise | Findings worksheet |
| 35–45 | Architecture drawing | Learner diagram |
| 45–55 | Verification | Local evidence |
| 55–60 | Quiz | Score ≥ 4/5 |

## Safety, cost and cleanup

Required work is local and uses no credentials or AWS resources. Docker image storage and builds are local costs; ECR storage, scanning, transfer and ECS resources are optional and potentially billable. If separately authorized, verify account/Region/role, label the image, and remove only dedicated images/tasks after recording evidence. Do not log secrets or bake `.env` files into an image.

## Focused concepts and trade-offs

The builder stage needs compilers and package metadata; the runtime stage should contain only production dependencies and compiled output. Pin a base-image family, use a lockfile, order stable layers before source layers, run as a non-root user, and expose only the intended port. Smaller images can reduce transfer time but should not remove debugging or certificate files needed by the runtime. A health endpoint is not a complete dependency health check.

## Required local hands-on

From this directory, inspect `../docker/Dockerfile.nestjs`. Identify the builder/runtime boundary, the user identity, the copied files and the failure behavior if a lockfile is absent. If Docker is installed, run a build against a local synthetic context; otherwise perform a static review. Record five risks and one remediation for each.

## Learner-owned architecture exercise

Draw the image build, registry, task and load balancer boundary yourself. Mark where source, dependencies, secrets, logs and health checks live; do not treat the drawing as deployed infrastructure.

## Verification and expected evidence

Expected local evidence is Dockerfile syntax/build output or a documented static review. It does not prove ECR scanning, ECS scheduling, IAM, ALB routing, vulnerability status or production readiness.

## Definition of done

Complete the review, drawing, quiz and cleanup worksheet; explain why the runtime image should not contain build credentials.

## Key takeaways

Multi-stage builds separate build capability from runtime capability. Reproducibility, non-root execution and explicit health contracts matter more than a minimal line count.

## Official references

- [Dockerfile best practices](https://docs.docker.com/develop/develop-images/dockerfile_best-practices/)
- [ECS task definitions](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_definitions.html)

## Next lesson

[Day 37 — Amazon ECR](../day-37/day-37-notes.md)
