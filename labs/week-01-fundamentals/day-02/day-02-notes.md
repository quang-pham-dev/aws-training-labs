# AWS Account Security, Root Protection, MFA & CLI

> **AWS Training · Week 01 / Day 02** · 60 minutes · Fundamentals
> [Week overview](../README.md) · [Previous: Day 01](../day-01/day-01-notes.md) · [Interactive exercise](day-02.html)

## Learning outcomes

- [ ] Explain why the AWS account root user is not a daily-use identity.
- [ ] Build a root-account protection checklist with MFA and recovery controls.
- [ ] Distinguish IAM users, IAM roles, and IAM Identity Center workforce users.
- [ ] Configure a named AWS CLI profile using temporary Identity Center credentials.
- [ ] Keep this training local-first and avoid creating billable AWS resources.

## 60-minute learning plan

| Time | Activity | Evidence |
|---|---|---|
| 00–10 | Account identities | Root/workforce/role comparison |
| 10–20 | Root protection | MFA and recovery checklist |
| 20–35 | IAM access model | Temporary credentials and least privilege |
| 35–45 | AWS CLI profiles | Safe command walkthrough |
| 45–55 | Zero-cost exercise | Account security baseline |
| 55–60 | Quiz and review | At least 4/5 |

## Part 1 — Account identities and boundaries

The **AWS account root user** is created with the account email and has unrestricted access to the account. Use it only for tasks that specifically require root credentials. It is not an application identity, an everyday administrator identity, or an AWS CLI profile.

For human access, prefer **IAM Identity Center** workforce users. A workforce user signs in through the access portal and assumes a permission-set-backed role in an AWS account. The resulting credentials are temporary. Workloads should use IAM roles rather than human credentials.

| Identity | Normal use | Credential posture |
|---|---|---|
| Root user | Rare account-level tasks | Highly privileged; protect with MFA; no daily use |
| IAM Identity Center workforce user | Human console and CLI access | Temporary role credentials |
| IAM role | Workload or delegated access | Temporary credentials; no shared password |
| IAM user | Legacy or narrow compatibility case | Avoid long-lived keys where possible |

**Mental model:** people sign in as workforce users; workloads assume roles; the root user is an emergency/account-management identity.

## Part 2 — Root protection and least privilege

Do not put real credentials in this repository, shell history, screenshots, or lesson answers. Start with the smallest permission set needed for the task and expand only when an observed access failure is understood.

### Root-account checklist

- [ ] Use a unique root password stored in an approved password manager.
- [ ] Enable MFA for the root user; prefer a passkey or security key where practical.
- [ ] Keep the root recovery email and phone number current and accessible.
- [ ] Do not create root access keys.
- [ ] Do not share root credentials or MFA devices.
- [ ] Record the small set of actions that require root access.
- [ ] Create a separate human access path for everyday work.
- [ ] Turn on billing and cost guardrails before creating resources.

The checklist is a design and review exercise for this training. Do not change a real AWS account unless you explicitly intend to do so and have confirmed the account, permissions, MFA device, and cost impact.

## Part 3 — AWS CLI with IAM Identity Center

Check the local CLI without contacting AWS:

```bash
aws --version
```

For an account already configured with IAM Identity Center, the profile setup is conceptually:

```bash
aws configure sso --profile lab-readonly
aws sso login --profile lab-readonly
aws sts get-caller-identity --profile lab-readonly
```

The wizard asks for the SSO start URL, Identity Center Region, AWS account, permission set, and default Region. Use `ap-southeast-1` as this project’s reference Region only when the account assignment actually supports it. Use an explicit profile on every training command:

```bash
aws ec2 describe-regions --profile lab-readonly --output table
```

This example reads service metadata and does not create an EC2 instance. Still verify the account and profile first with `sts get-caller-identity`. A successful identity call identifies the caller; it does not prove least privilege, MFA compliance, or service access.

## Part 4 — Learner-owned architecture practice

Draw your own local flow from human sign-in to Identity Center assignment, temporary role credentials, and a harmless CLI metadata call. No generated diagram is supplied.

- [ ] Separate root account-management access from the daily human path.
- [ ] Label human MFA and temporary credential expiry boundaries.
- [ ] Show the Identity Center workforce user assuming a permission-set-backed role.
- [ ] Show a workload role separately from human credentials.
- [ ] Mark `ap-southeast-1` as a design reference and verify the actual account assignment before any live work.
- [ ] Keep passwords, access keys, SSO caches, and account identifiers outside code, screenshots, and Git.

**Decision prompt:** why is a named temporary profile safer to reason about than an embedded access key? Record who owns MFA/recovery review and what you would do if the caller identity or target account is unclear.

## Part 5 — Required zero-cost exercise

Create a private local `account-security-baseline.md` from this synthetic checklist. Do not paste secrets or account numbers:

```md
# Account Security Baseline

- Root MFA: [ ]
- Root access keys absent: [ ]
- Recovery contacts reviewed: [ ]
- IAM Identity Center workforce user: [ ]
- Default permission set is least privilege: [ ]
- Named CLI profile uses temporary credentials: [ ]
- `sts get-caller-identity` verified before lab commands: [ ]
- Billing/cost guardrail reviewed: [ ]
- No paid resource created for this lesson: [ ]
```

Explain why each item matters. No account, login, AWS CLI configuration, or cloud resource is required for completion.

## Verification and expected evidence

The local checklist and your drawing are the required evidence. Open [day-02.html](day-02.html), complete its five learning checks, answer all five questions, reload to check progress persistence, and reset this day only. No live AWS call is required. Storage may be unavailable in private/file browsing; the exercise still works in memory.

## Definition of done

- [ ] Complete the local account-security baseline and explain each item.
- [ ] Your drawing satisfies all six architecture checks.
- [ ] Quiz score is at least 4/5 and explanations are reviewed.
- [ ] No account changes, login, or cloud resources were needed.
- [ ] Keep only synthetic evidence; discard private scratch notes when finished.

## Key takeaways

Root credentials are powerful and should be used rarely. MFA reduces the impact of a stolen password but does not replace least privilege. IAM Identity Center and IAM roles provide temporary access for people and workloads. Named profiles make the target account and permission boundary explicit.

## Official references

- [AWS account root user](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_root-user.html)
- [Root user best practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-best-practices.html)
- [MFA for the root user](https://docs.aws.amazon.com/IAM/latest/UserGuide/enable-mfa-for-root.html)
- [IAM security best practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)
- [Configure IAM Identity Center authentication with the AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sso.html)

Revalidate current AWS console labels, account policy, and pricing before making live changes. This is a local-first educational exercise, not a production security audit.

## Next lesson

[Day 03 — IAM Fundamentals: Users, Groups, Roles & Policies](../day-03/day-03-notes.md) · [Day 03 exercise](../day-03/day-03.html)
