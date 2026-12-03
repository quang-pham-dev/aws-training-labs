# Automated GitHub Actions Pipeline: Test, Build, Push & ECS Deploy

> **Duration:** 60 minutes · **Level:** Intermediate

## Learning outcomes

- Separate CI validation from registry push and ECS deployment permissions.
- Review a workflow for secret handling, artifact identity and approval gates.
- Design a pipeline whose required local path stops before cloud mutation.

## 60-minute learning plan

| Time | Activity | Output |
|---|---|---|
| 00–15 | Pipeline stages | Trust map |
| 15–35 | Workflow review | Gate checklist |
| 35–45 | Architecture drawing | Delivery flow |
| 45–55 | Verification | Local YAML evidence |
| 55–60 | Quiz | Score ≥ 4/5 |

## Safety, cost and cleanup

The supplied workflow runs local validation and has push/deploy jobs guarded by `ENABLE_CLOUD_DEPLOY != 'true'`. Do not add long-lived keys. Hosted runners, registries, ECS, ALB and logs may incur costs. Optional enablement requires OIDC trust review, account/Region verification, least privilege, approval and a cleanup owner.

## Focused concepts and trade-offs

Build once and promote the same digest. Keep tests, image build, scan, push and deployment as visible gates. OIDC short-lived credentials are preferable to repository secrets containing access keys. A green CI run proves the workflow steps ran; it does not prove a production deployment, healthy service or safe migration. Rollback should point to a known digest and application/database compatibility plan.

## Required local hands-on

Inspect `../.github/workflows/ci.yml` and `../docker/Dockerfile.nestjs`. Explain which jobs run by default, where a push/deploy could start, and which permissions must be reviewed. Parse YAML with an available local tool or perform a structural review; do not enable cloud jobs.

## Learner-owned architecture exercise

Draw commit → CI → image digest → registry → approval → ECS deployment, including identity federation, artifact promotion, health gate, rollback and notification boundaries.

## Verification and expected evidence

Expected evidence is local YAML/Docker review and test/build output. It cannot prove GitHub-hosted execution, OIDC trust, ECR scanning, ECS rollout or ALB health.

## Definition of done

Complete the workflow review, drawing, quiz and safe rollback/cleanup worksheet.

## Key takeaways

CI/CD is a chain of permissions and evidence. Make cloud mutation opt-in, reviewable and reversible.

## Official references

- [GitHub Actions OIDC with AWS](https://docs.github.com/en/actions/deployment/security-hardening-your-deployments/configuring-openid-connect-in-amazon-web-services)
- [Amazon ECS deployment](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-ecs.html)

## Next lesson

[Day 41 — IaC paradigms](../../week-09-iac/day-41/day-41-notes.md)
