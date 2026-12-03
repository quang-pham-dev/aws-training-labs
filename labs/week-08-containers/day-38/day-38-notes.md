# Amazon ECS & Fargate: Task Definitions, Services & Task Execution Roles

> **Duration:** 60 minutes · **Level:** Intermediate

## Learning outcomes

- Distinguish task definition, task, service, execution role and task role.
- Explain desired count, deployment replacement and health-driven scheduling.
- Review a synthetic task boundary without deploying it.

## 60-minute learning plan

| Time | Activity | Output |
|---|---|---|
| 00–15 | ECS objects and roles | Boundary table |
| 15–35 | Task worksheet | Role mapping |
| 35–45 | Architecture drawing | Two-AZ sketch |
| 45–55 | Verification | Failure analysis |
| 55–60 | Quiz | Score ≥ 4/5 |

## Safety, cost and cleanup

The required exercise is a local task-definition review. Fargate, load balancers, logs, NAT and public IPv4 can incur charges. Optional deployment requires account, Region, quota, role and budget checks; remove only dedicated services/tasks/target groups after checking that shared resources are not referenced.

## Focused concepts and trade-offs

The execution role lets the platform pull images and publish logs; the task role is assumed by application code. Putting application permissions in the execution role is an avoidable privilege leak. A service maintains desired count, but desired count is not proof of readiness. Deployment circuit breakers, graceful shutdown and health checks determine whether replacement is safe.

## Required local hands-on

Write a synthetic task definition table with image digest, CPU/memory, port, environment names (not values), execution-role actions and task-role actions. Identify which fields are configuration versus secret material. Do not deploy.

## Learner-owned architecture exercise

Draw cluster/service/task relationships across two AZs and mark execution-role versus task-role trust boundaries, log destination and health signal.

## Verification and expected evidence

Expected evidence is a role/action matrix and failure analysis for image-pull, health-check and task-crash cases. It cannot prove ECS scheduling, IAM, image pull or networking.

## Definition of done

Complete the matrix, drawing, quiz and explicit cleanup/rollback decision.

## Key takeaways

ECS objects have different lifecycles, and execution permissions must not be confused with application permissions.

## Official references

- [Amazon ECS task IAM roles](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-iam-roles.html)
- [Amazon ECS task definitions](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_definitions.html)

## Next lesson

[Day 39 — ALB routing and health checks](../day-39/day-39-notes.md)
