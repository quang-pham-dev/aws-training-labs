# AWS CDK Fundamentals: Stacks, Constructs (L1/L2/L3), and Context

> **Duration:** 60 minutes · **Level:** Intermediate

## Learning outcomes

- Distinguish app, stack, construct and synthesized template.
- Explain L1/L2/L3 abstraction trade-offs and context lookup risk.
- Keep environment values explicit and reviewable.

## 60-minute learning plan

| Time | Activity | Output |
|---|---|---|
| 00–15 | CDK object model | Ownership table |
| 15–35 | Read the stack | Synth expectations |
| 35–45 | Architecture drawing | Learner sketch |
| 45–55 | Verification | Static evidence |
| 55–60 | Quiz | Score ≥ 4/5 |

## Safety, cost and cleanup

`cdk synth` is the required safe path. Bootstrap, deploy, lookup and destroy can create or retain resources and incur charges. Verify account/Region before any live command; do not commit context with sensitive account metadata.

## Focused concepts and trade-offs

L1 constructs map closely to CloudFormation; L2 adds sensible APIs; L3 composes patterns. Higher abstraction improves speed but may hide defaults. Context lookups can make synthesis depend on an account/Region, so pin or review context and keep environment selection explicit.

## Required local hands-on

Read `../cdk/erp-network-stack.ts`, identify resources, inputs and outputs, then list what a synth diff should review. Keep the sample deploy-disabled.

## Learner-owned architecture exercise

Draw app → stack → constructs → synthesized template → CloudFormation boundary and label account/Region inputs.

## Verification and expected evidence

TypeScript/static syntax or `cdk synth` when dependencies are already available; no deployment evidence is implied.

## Definition of done

Complete object mapping, drawing, quiz and context review.

## Key takeaways

CDK is code that produces infrastructure templates; the synthesized output is the review boundary.

## Official references

- [AWS CDK constructs](https://docs.aws.amazon.com/cdk/v2/guide/constructs.html)
- [CDK context](https://docs.aws.amazon.com/cdk/v2/guide/context.html)

## Next lesson

[Day 43 — VPC and database](../day-43/day-43-notes.md)
