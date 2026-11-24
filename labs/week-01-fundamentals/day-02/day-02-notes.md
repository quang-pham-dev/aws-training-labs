# AWS Training · Week 01 / Day 02

> **AWS Account Security, Root Protection, MFA & CLI Identity**  
> **Duration:** 60 minutes · **Level:** Fundamentals

## Learning outcomes

- [ ] Explain why the AWS account root user is not a daily-use identity.
- [ ] Build a root-account protection checklist with MFA and recovery controls.
- [ ] Distinguish IAM users, IAM roles, and IAM Identity Center workforce users.
- [ ] Configure a named AWS CLI profile using temporary Identity Center credentials.
- [ ] Keep this training local-first and avoid creating billable AWS resources.

## 60-minute learning plan

| Time | Activity | Output |
|---|---|---|
| 00–10 min | Account identities | Root, workforce user, role comparison |
| 10–20 min | Root protection | MFA and recovery checklist |
| 20–35 min | IAM access model | Temporary credentials and least privilege |
| 35–45 min | AWS CLI profiles | Safe command walkthrough |
| 45–55 min | Zero-cost exercise | Account security baseline |
| 55–60 min | Quiz and review | Score ≥ 4/5 |

## Part 1 — AWS account identities

The **AWS account root user** is created with the account email and has unrestricted access to the account. Use it only for tasks that specifically require root credentials. It is not an application identity, an everyday administrator identity, or an AWS CLI profile.

For human access, prefer **IAM Identity Center** workforce users. A workforce user signs in through the access portal and assumes a permission-set-backed role in an AWS account. The resulting credentials are temporary.

| Identity | Use | Credential posture |
|---|---|---|
| Root user | Rare account-level tasks | Highly privileged; protect with MFA; no daily use |
| IAM Identity Center workforce user | Human console and CLI access | Temporary role credentials |
| IAM role | AWS workload or delegated access | Temporary credentials; no shared password |
| IAM user | Legacy or narrow compatibility case | Avoid long-lived keys where possible |

> **Mental model:** people sign in as workforce users; workloads assume roles; the root user is an emergency/account-management identity.

## Part 2 — Root protection baseline

Do not put real credentials in this repository, shell history, screenshots, or lesson answers.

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

## Part 3 — IAM and least privilege

IAM policies describe **what** an identity may do, **which resources** it may access, and optionally **under which conditions**. Start with the smallest permission set needed for the task, then expand only when an observed access failure is understood.

For this training, model two permission sets:

| Permission set | Intended use | Training posture |
|---|---|---|
| `ReadOnly` | Inspect resources and learn service metadata | Default for exploration |
| `LabDeveloper` | Perform only the current lab actions | Time-boxed and scoped |

Avoid attaching `AdministratorAccess` merely to make a command work. Do not use access keys from the root user. For workloads, use IAM roles rather than embedding keys in code or `.env` files.

## Part 4 — AWS CLI with IAM Identity Center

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

The wizard asks for the SSO start URL, the Identity Center Region, the AWS account, the permission set, and a default Region. Use `ap-southeast-1` as this project’s reference Region only when the account assignment actually supports it.

Use an explicit profile on every training command:

```bash
aws ec2 describe-regions --profile lab-readonly --output table
```

This example reads service metadata. It does not create an EC2 instance. Still verify the account and profile first with `sts get-caller-identity`.

## Part 5 — Zero-cost account security exercise

Create a local file named `account-security-baseline.md` from the checklist below. Do not paste secrets or account numbers.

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

**Definition of done:** complete the local checklist, explain why each item matters, and score at least 4/5 in `day-02.html`.

## Key takeaways

- Root credentials are powerful and should be used rarely.
- MFA reduces the impact of a stolen password but does not replace least privilege.
- IAM Identity Center and IAM roles provide temporary access for people and workloads.
- Named profiles make the target account and permission boundary explicit.
- A successful CLI command is not evidence that the command was safe; verify identity, scope, and cost first.

## Next lesson

**[Week 01 · Day 03 — IAM Fundamentals: Users, Groups, Roles & Policies](../day-03/day-03-notes.md).** *(Planned; final path reserved.)*

[Day 03 exercise](../day-03/day-03.html) *(Planned)* · [Week 01 overview](../README.md)

## Official references

- [AWS account root user](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_root-user.html)
- [Root user best practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-best-practices.html)
- [MFA for the root user](https://docs.aws.amazon.com/IAM/latest/UserGuide/enable-mfa-for-root.html)
- [IAM security best practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)
- [Configure IAM Identity Center authentication with the AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sso.html)

*This lesson is educational and local-first. Verify current AWS console labels, account policy, and pricing before making live changes.*
