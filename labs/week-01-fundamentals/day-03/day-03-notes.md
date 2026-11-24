# IAM Fundamentals: Users, Groups, Roles & Policies

> **AWS Training · Week 01 / Day 03** · 60 minutes · Fundamentals
> [Week overview](../README.md) · [Previous: Day 02](../day-02/day-02-notes.md) · [Interactive exercise](day-03.html)

## Learning outcomes

- [ ] Distinguish an IAM user, IAM group, IAM role, and Identity Center workforce user.
- [ ] Separate a role's trust policy from its permissions policies.
- [ ] Scope an S3 read policy to synthetic ERP invoice objects.
- [ ] Explain default deny, explicit deny, and limits of a local policy review.
- [ ] Sketch your own human/workload access boundaries without deploying them.

## 60-minute learning plan

| Time | Activity | Evidence |
|---|---|---|
| 00–10 | Identity vocabulary | User/group/role comparison |
| 10–20 | Trust and permissions | Who can assume vs what they can do |
| 20–35 | Synthetic policy exercise | Five request decisions with reasons |
| 35–45 | Learner architecture practice | Your drawing and acceptance checklist |
| 45–55 | Verification and trade-offs | JSON check and review limitations |
| 55–60 | Quiz | At least 4/5 |

## Part 1 — Identity and access boundaries

| Concept | Purpose | Trade-off / boundary |
|---|---|---|
| IAM user | Identity within one AWS account | Can have long-lived credentials; avoid for ordinary workforce access |
| IAM group | Collection of IAM users with shared permissions | Not an identity that signs in; does not contain roles or Identity Center users |
| IAM role | Assumable identity for delegation or workloads | Temporary sessions still need scoped permissions and controlled trust |
| Identity Center workforce user | Federated human access through account assignments and permission sets | Separate from an IAM user; requires administrator-managed assignments |
| Policy | JSON statements governing access | A policy document is not the complete effective-permissions picture |

Use Identity Center for a human analyst and an IAM role for the synthetic ERP application. Do not embed access keys in a Next.js client or NestJS environment file. A role's **trust policy** identifies who may assume it and under what conditions; its **permissions policy** defines actions/resources after assumption. Neither replaces the other. An ECS task role gives application permissions; the ECS task execution role has a separate infrastructure purpose.

## Part 2 — Least privilege, evaluated carefully

A statement has `Effect`, `Action`, `Resource`, and optionally `Condition`. An identity-based policy normally omits `Principal`; a role trust policy includes the trusted principal. Scope both the action and resource: allowing only reads on every bucket is broader than reading one invoice prefix.

Requests start implicitly denied. A matching allow can authorize access; an applicable explicit deny overrides an allow. Boundaries, session policies, SCPs/RCPs, resource policies, cross-account rules, and service-specific behavior can affect the result. The exercise below deliberately assumes **only this identity policy**, same-account access, no other policy types, and synthetic unencrypted objects. An absence of allow here is not an explicit deny or proof that no other policy could grant access.

## Part 3 — Required local synthetic exercise

**Account/cost guardrail:** no account, AWS CLI, bucket, IAM identity, or login is needed. Do not attach the policy anywhere, use real account identifiers, or call S3. The bucket name below is fictional; do not try to create it. Any future live deployment requires separate authorization, target account/role/Region verification, pricing review, and a cleanup owner. `ap-southeast-1` is a design reference only.

Open [least-privilege-policy.json](examples/least-privilege-policy.json). It is a teaching **identity permissions policy**, not a bucket policy or trust policy. It permits listing only `invoices/*` and getting objects only under that prefix. Bucket-level `ListBucket` uses a bucket ARN; object-level `GetObject` uses an object ARN. The prefix condition restricts listing requests; it does not grant object access by itself.

Create a private local `policy-review.md` with your prediction, matching statement, and reason for each request:

| Synthetic request | Expected under the isolated exercise model | Reason |
|---|---|---|
| List `erp-training-synthetic` with prefix `invoices/` | Allow | `ListInvoicePrefix` and matching prefix condition |
| List the bucket without a prefix | Implicit deny | Condition does not match |
| Get `invoices/INV-DEMO-001.json` | Allow | `ReadInvoiceObjects` resource matches |
| Get `payroll/DEMO.json` | Implicit deny | Object outside allowed prefix |
| Delete `invoices/INV-DEMO-001.json` | Implicit deny | No `DeleteObject` allow |

Then add two challenge cases: listing with prefix `payroll/` (implicit deny), and getting an invoice when an applicable organization policy explicitly denies it (deny). Explain why replacing `Resource` with `*` would weaken isolation. Explain why SSE-KMS encrypted objects would require separately reviewed KMS permissions and key policy, beyond this exercise.

## Learner-owned architecture practice

Draw this yourself on paper or your preferred local tool; no generated diagram is supplied. Show a human analyst entering through Identity Center, a permission-set-backed role, the ERP workload role, and the synthetic S3 invoice boundary.

- [ ] Label the human authentication path separately from workload role assumption.
- [ ] Mark trust edges (who assumes) separately from permission edges (what is accessible).
- [ ] Show the invoice prefix and deny/no-grant paths for payroll and deletion.
- [ ] Mark temporary credential expiry, MFA for human entry, and no browser-embedded keys.
- [ ] Mark account and `ap-southeast-1` as design labels; IAM itself is global.
- [ ] State which effective-permission layers the simple policy model omits.

**Decision prompt:** why choose a workload role instead of sharing the analyst's credentials? Record who owns trust-policy review and how access would be removed when the analyst leaves.

## Verification and expected evidence

From the repository root, with Node.js installed:

```bash
node -e 'const fs=require("node:fs"); const p=JSON.parse(fs.readFileSync("labs/week-01-fundamentals/day-03/examples/least-privilege-policy.json","utf8")); console.log(p.Version, p.Statement.length)'
```

Expected output: `2012-10-17 2`. This checks JSON syntax and counts statements; it does **not** run IAM policy evaluation, validate permissions in AWS, or prove deployability. Compare all five local decisions against the table and explain the two challenge cases. Open [day-03.html](day-03.html), answer all five questions, check feedback, reload to verify local persistence, then reset only this day's progress. Storage may be unavailable in private/file browsing; the quiz still works in memory.

## Definition of done

- [ ] Five request decisions and two challenge explanations are recorded locally.
- [ ] JSON parses with the expected version and two statements.
- [ ] Your own architecture drawing satisfies the checklist.
- [ ] Quiz score is at least 4/5, with incorrect answers reviewed.
- [ ] No account changes or cloud resources were made. Keep only synthetic notes; discard local scratch files when finished.

## Key takeaways

Groups organize IAM users; roles delegate access through temporary sessions. Trust and permissions answer different questions. Least privilege scopes actions, resources, and conditions; a local JSON review cannot establish effective live access.

## Official references

- [IAM identities: users, groups, and roles](https://docs.aws.amazon.com/IAM/latest/UserGuide/id.html)
- [IAM security best practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)
- [Policy evaluation logic](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html)
- [S3 policy actions and resources](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-with-s3-policy-actions.html)
- [S3 condition keys and prefix examples](https://docs.aws.amazon.com/AmazonS3/latest/userguide/amazon-s3-policy-keys.html)

Revalidate AWS policy behavior and current service guidance before any live use. This is a synthetic exercise, not a production policy recommendation.

## Next lesson

[Day 04 — AWS CLI v2 Setup & Least-Privilege Identity Management](../day-04/day-04-notes.md) · [Day 04 exercise](../day-04/day-04.html)
