# Multi-Environment Deployments (dev, staging, prod) & Parameter Store

> **Duration:** 60 minutes · **Level:** Intermediate

## Learning outcomes

- Define environment separation and promotion rules.
- Distinguish configuration, secrets and parameters.
- Prevent accidental production deployment through explicit context and approvals.

## 60-minute learning plan

| Time | Activity | Output |
|---|---|---|
| 00–15 | Environment model | Matrix |
| 15–35 | Parameter review | Ownership table |
| 35–45 | Architecture drawing | Promotion flow |
| 45–55 | Verification | Guardrail evidence |
| 55–60 | Quiz | Score ≥ 4/5 |

## Safety, cost and cleanup

Parameter Store, KMS, stacks and environments may incur charges or retain sensitive values. Required work is a local matrix. Optional changes require account/Region/context verification, least privilege, approvals, backup and cleanup ownership; never print secret values.

## Focused concepts and trade-offs

Environment names should select isolated state, accounts or stacks rather than silently changing a production value. Plain configuration and encrypted secrets have different handling. Parameter names, KMS keys, stack names and deletion policies must be reviewed together. Promotion should reuse an artifact while changing approved configuration deliberately.

## Required local hands-on

Create dev/staging/prod rows for account, Region, stack, parameter path, secret owner, approval and rollback. Mark which values can be committed and which must be referenced only.

## Learner-owned architecture exercise

Draw commit → synth → environment approval → parameter resolution → deployment; mark account boundaries and secret flow.

## Verification and expected evidence

Local matrix and static CDK review only; no Parameter Store or KMS API call is required or implied.

## Definition of done

Complete the matrix, drawing, quiz and production guardrail review.

## Key takeaways

Environment separation is a safety boundary, not just a string in a command.

## Official references

- [Systems Manager Parameter Store](https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-parameter-store.html)
- [CDK context and environments](https://docs.aws.amazon.com/cdk/v2/guide/configure-env.html)

## Next lesson

[Day 45 — CDK Pipelines and GitOps](../day-45/day-45-notes.md)
