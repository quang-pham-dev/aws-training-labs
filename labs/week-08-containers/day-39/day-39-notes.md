# Application Load Balancer (ALB) Routing & Health Checks

> **Duration:** 60 minutes · **Level:** Intermediate

## Learning outcomes

- Explain listener, target group, rule priority and health-check behavior.
- Diagnose healthy-target versus application, network and dependency failures.
- Define a safe local health contract.

## 60-minute learning plan

| Time | Activity | Output |
|---|---|---|
| 00–15 | ALB flow | Request path |
| 15–35 | Health worksheet | Failure matrix |
| 35–45 | Architecture drawing | Routing sketch |
| 45–55 | Verification | Expected status |
| 55–60 | Quiz | Score ≥ 4/5 |

## Safety, cost and cleanup

Local reasoning is free. ALB hours, LCU usage, targets, logs, cross-AZ traffic and public networking are potentially billable. Optional live work must verify listener/target ownership, security groups, health-path exposure and cleanup dependencies; remove only dedicated target groups/listeners after traffic is drained.

## Focused concepts and trade-offs

A health endpoint should be cheap, authenticated where appropriate, and explicit about whether it checks process liveness or critical dependencies. Deep dependency checks can cause cascading unhealthy tasks. ALB rule priority is deterministic; a target can be healthy while an application route returns a 500. Timeouts, deregistration delay and graceful shutdown affect deployment behavior.

## Required local hands-on

Create a table for `/health/live`, `/health/ready`, `/api/invoices` and `/unknown`: expected status, dependency assumptions, target-group consequence and operator action. Test the table against a synthetic request matrix; no ALB call is required.

## Learner-owned architecture exercise

Draw clients, listener rules, target groups, tasks and AZs. Mark security-group directions, health endpoint, timeout and deregistration behavior.

## Verification and expected evidence

Expected evidence is a deterministic request/health matrix. It cannot prove ALB routing, DNS, target reachability, TLS or deployment behavior.

## Definition of done

Complete the matrix, drawing, quiz and a rollback plan for a failed health-check deployment.

## Key takeaways

Health checks are contracts with failure semantics, not just a ping; routing and readiness must be tested separately.

## Official references

- [ALB target health](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html)
- [ALB listener rules](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/listener-update-rules.html)

## Next lesson

[Day 40 — GitHub Actions pipeline](../day-40/day-40-notes.md)
