# Amazon ECR: Repository Policies, Image Scanning & Immutability

> **Duration:** 60 minutes · **Level:** Intermediate

## Learning outcomes

- Explain repository policy, image tags, digest identity and immutability.
- Separate vulnerability findings from exploitability and deployment approval.
- Design a local release evidence record without pushing an image.

## 60-minute learning plan

| Time | Activity | Output |
|---|---|---|
| 00–15 | Registry concepts | Digest/tag comparison |
| 15–35 | Supply-chain worksheet | Release evidence |
| 35–45 | Architecture drawing | Learner diagram |
| 45–55 | Verification | Policy review |
| 55–60 | Quiz | Score ≥ 4/5 |

## Safety, cost and cleanup

No registry or AWS account is required. ECR storage, scanning, transfer and retained image layers can cost money. An optional live exercise must verify account/role/Region, budget and repository ownership before push; clean only dedicated tags/layers according to retention policy. Never paste registry tokens or account IDs into the lesson.

## Focused concepts and trade-offs

Tags are convenient pointers; a digest identifies immutable content. Mutable tags simplify development but weaken rollback evidence. Repository policy should grant the narrow push/pull actions to the intended role, while task execution and task roles remain separate. A scan is evidence for triage, not an automatic statement that an image is safe or unsafe; pin approved digests and record the scanner timestamp and base-image version.

## Required local hands-on

Create a synthetic release record containing image name, commit, digest placeholder, scan timestamp, severity decision, approver and rollback digest. Review `../docker/Dockerfile.nestjs` for package-manager and base-image risks. Do not call ECR.

## Learner-owned architecture exercise

Draw developer → CI → registry → ECS task role/execution role flows. Mark trust boundaries, immutable artifact identity, scan gate and cleanup owner.

## Verification and expected evidence

Expected evidence is a redacted local release worksheet and policy review. It cannot prove a live scan, registry policy, IAM decision or image vulnerability result.

## Definition of done

Complete the worksheet, drawing, quiz and a rollback decision using digests rather than mutable tags.

## Key takeaways

Registry security combines authorization, immutable identity, scan interpretation, retention and auditable promotion.

## Official references

- [Amazon ECR image tagging](https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-tag-mutability.html)
- [Amazon ECR image scanning](https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-scanning.html)

## Next lesson

[Day 38 — ECS and Fargate](../day-38/day-38-notes.md)
