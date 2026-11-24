# AWS CLI v2 Setup & Least-Privilege Identity Management

> **AWS Training · Week 01 / Day 04** · 60 minutes · Fundamentals
> [Week overview](../README.md) · [Previous: Day 03](../day-03/day-03-notes.md) · [Interactive exercise](day-04.html)

## Learning outcomes

- [ ] Identify CLI v2 and distinguish configuration from authentication.
- [ ] Inspect harmless local profile fields without printing credentials.
- [ ] Explain Identity Center sessions, account roles, and temporary credential expiry.
- [ ] Compare synthetic caller identity against an intended account and role.
- [ ] Stop on ambiguous identity rather than widening permissions.

## 60-minute learning plan

| Time | Activity | Evidence |
|---|---|---|
| 00–10 | CLI v2 and access model | Installation/version decision |
| 10–20 | Named profiles | Configuration vs credentials comparison |
| 20–35 | Synthetic identity exercise | Expected/observed identity table |
| 35–45 | Learner architecture practice | Credential-flow drawing checklist |
| 45–55 | Failure handling and verification | Stop/go decisions |
| 55–60 | Quiz | At least 4/5 |

## Part 1 — Configure, authenticate, authorize

CLI v2 is a local client, not an AWS account. Installation does not grant access. Use the official installer appropriate for your OS if you choose to install it; installation is optional for this lesson. Verify a chosen installer source/version before running it; avoid arbitrary install scripts.

A **named profile** selects configuration. An Identity Center profile links an SSO session, account assignment, role name, and default service Region. The SSO Region is where Identity Center is configured; it need not equal the workload Region `ap-southeast-1`. A profile name such as `lab-readonly` is only a label, not enforcement of read-only permissions.

The recommended SSO token-provider flow supports refresh within session limits. Credentials still expire, assignments can be revoked, and a valid session is not permanent authorization. Human sign-in/MFA happens at the identity provider. AWS service calls use temporary role credentials; do not export them to a lesson file. IAM users with static keys are not the default workforce path.

## Part 2 — Safe local inspection (optional tooling)

**Required path:** read the synthetic fixtures below. No CLI installation, account, login, config edit, or AWS API call is required.

If CLI v2 is already installed, these commands inspect local configuration and do not create AWS resources:

```bash
aws --version
aws configure list-profiles
aws configure get region --profile lab-readonly
aws configure get sso_session --profile lab-readonly
```

Expected version shape: `aws-cli/2.x...`; actual platform/version varies. Missing profile/field output is acceptable: stop and use the synthetic exercise. Do not create a profile to satisfy this lesson. Keep real profile names private and do not copy command output into Git. Avoid dumping `~/.aws/credentials`, environment values, SSO caches, or `--debug` logs. Do not use `configure get` to retrieve access keys or tokens.

## Part 3 — Required local synthetic exercise

Read this **non-runnable pseudoconfiguration**; angle-bracket placeholders intentionally avoid account numbers and working portal URLs. Do not install it in `~/.aws/config`.

```ini
[profile lab-readonly]
sso_session = training-workforce
sso_account_id = <SYNTHETIC-TRAINING-ACCOUNT>
sso_role_name = TrainingReadOnly
region = ap-southeast-1
output = json

[sso-session training-workforce]
sso_start_url = <SYNTHETIC-ACCESS-PORTAL>
sso_region = <IDENTITY-CENTER-REGION>
sso_registration_scopes = sso:account:access
```

Treat this as redacted, synthetic STS output, not an ARN you can execute against:

```json
{
  "Account": "SYNTHETIC-TRAINING-ACCOUNT",
  "Arn": "arn:aws:sts::<SYNTHETIC-TRAINING-ACCOUNT>:assumed-role/TrainingReadOnly/demo-session",
  "UserId": "SYNTHETIC-ROLE:demo-session"
}
```

Create a private local `identity-review.md`. Record intended profile, account label, assigned role, workload Region, SSO Region source, observed caller, and a decision for each case:

| Case | Expected decision | Reason |
|---|---|---|
| Synthetic caller matches intended account and assigned role | Identity matches for this exercise | Still does not prove permission to access a service |
| Caller belongs to a different account | Stop | Wrong target even if command succeeded |
| Caller ARN identifies root or an unexpected role | Stop | Wrong credential source or assignment |
| Session expired or login required | Stop; remain local | Never replace with root keys or widen permissions |
| Profile missing, or service Region unclear | Stop; remain local | Resolve configuration with the account owner |

Real Identity Center provisioned role names can include generated prefixes/suffixes; verify the administrator-approved assignment rather than guessing from `TrainingReadOnly`. Identify two differences between this simplified fixture and a real response (redacted account value and simplified role name).

## Part 4 — Optional live read-only identity check, not required

Only an already authorized learner with an existing valid temporary session may consider the following. Confirm the **approved training account**, permission-set assignment, profile configuration, credential-source overrides, approved AWS endpoint, and `ap-southeast-1` Region first. Do not log in, configure SSO, or change credentials for this lesson. Inspect sensitive values privately; never paste them into the repository.

```bash
aws sts get-caller-identity --profile lab-readonly --region ap-southeast-1 --no-cli-pager
```

This contacts AWS, reveals account/role identity, and does not mutate resources. STS identity lookup does not itself provision billable infrastructure; review current pricing and any network/proxy costs before using a live environment. No cloud cleanup is needed for this read-only call. If it fails or requires login, stop and finish locally. Do not retry with administrator or root credentials. A successful response identifies the caller; it does not certify least privilege, MFA, or S3 access. This lesson does not require any live call to pass.

## Learner-owned architecture practice

Draw your own local flow from human browser sign-in to Identity Center assignment, named profile, temporary role session, and AWS API endpoint. No generated diagram is supplied.

- [ ] Mark configuration selection separately from authentication and authorization.
- [ ] Mark human MFA and temporary-session expiry/refresh boundaries.
- [ ] Label SSO Region separately from service Region.
- [ ] Show the expected account/role comparison before any later resource operation.
- [ ] Show stop paths for expired session, unexpected account, and missing profile.
- [ ] Keep token caches and credentials outside code, screenshots, and Git.

**Decision prompt:** what operational risk comes from omitting `--profile`? Record a rule for pausing when credential provenance or the target account is unclear; an explicit profile helps but does not replace caller verification.

## Verification and expected evidence

The five synthetic cases must yield one identity match and four stops. Write why the matching case still cannot prove service permissions. If you ran optional local inspection, note only “CLI v2 present/absent” and “field found/missing”; no real values are needed. Open [day-04.html](day-04.html), check scoring, reload progress, and reset this day only. No command output from a live account is required evidence.

## Definition of done

- [ ] Synthetic identity review covers all five cases and fixture limitations.
- [ ] Your drawing satisfies all six architecture checks.
- [ ] Quiz score is at least 4/5 and explanations are reviewed.
- [ ] No login, account mutation, or live resource creation was needed.
- [ ] Keep only synthetic evidence; discard private scratch notes when finished. Do not delete or alter existing AWS profiles/caches as cleanup.

## Key takeaways

Configuration selects a target; sign-in establishes a session; authorization controls actions. Temporary credentials reduce persistence risk but still require scoped permissions and account checks. A successful identity call is not a permissions audit.

## Official references

- [Install or update AWS CLI v2](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html)
- [Identity Center authentication with CLI](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sso.html)
- [CLI configuration and credential precedence](https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-configure.html)
- [configure list-profiles](https://docs.aws.amazon.com/cli/latest/reference/configure/list-profiles.html)
- [configure get](https://docs.aws.amazon.com/cli/latest/reference/configure/get.html)
- [STS get-caller-identity](https://docs.aws.amazon.com/cli/latest/reference/sts/get-caller-identity.html)

Revalidate current CLI commands, authentication behavior, and pricing before live use.

## Next lesson

[Day 05 — Billing Alerts, AWS Budgets & CIS Benchmark Audit](../day-05/day-05-notes.md) · [Day 05 exercise](../day-05/day-05.html)
