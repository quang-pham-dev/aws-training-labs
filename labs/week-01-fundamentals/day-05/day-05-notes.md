# Billing Alerts, AWS Budgets & CIS Benchmark Audit

> **AWS Training · Week 01 / Day 05** · 60 minutes · Fundamentals
> [Week overview](../README.md) · [Previous: Day 04](../day-04/day-04-notes.md) · [Interactive exercise](day-05.html)

## Learning outcomes

- [ ] Distinguish a budget notification from an enforceable spending cap.
- [ ] Choose actual/forecast thresholds, scope, recipients, and response ownership.
- [ ] Separate billing visibility from resource access permissions.
- [ ] Perform a CIS-oriented synthetic review without claiming compliance.
- [ ] Explain delayed cost data, evidence gaps, and cost-safe next steps.

## 60-minute learning plan

| Time | Activity | Evidence |
|---|---|---|
| 00–10 | Billing visibility | Account/billing-scope distinction |
| 10–20 | Budgets and alerts | Threshold/response design |
| 20–35 | Synthetic cost worksheet | Arithmetic and notification decisions |
| 35–45 | Learner architecture practice | Your notification/response flow |
| 45–55 | CIS-oriented review | Findings and evidence gaps |
| 55–60 | Quiz | At least 4/5 |

## Part 1 — Billing visibility is an access decision

Resource-read permissions do not automatically grant billing access. Billing console access can require account-level IAM access activation as well as suitable permissions; Organizations management/member accounts have different visibility and billing responsibilities. Ask the authorized billing owner which account, currency, charge types, and linked-account filters are in scope. Do not use root daily or grant AdministratorAccess to reveal a bill.

A bill, Cost Explorer, a CloudWatch billing alarm, and AWS Budgets serve different purposes. Cost Explorer helps analyze spend; a budget tracks targets with optional notifications/actions; a CloudWatch billing alarm watches estimated billing metrics. Enabling a service to inspect costs can itself require account changes or have pricing implications. None is required here.

## Part 2 — Alerts are not a hard cap

AWS Budgets supports actual and forecast cost notifications. Cost data and notifications lag usage; a threshold is not an instantaneous safety switch. Forecasts may be unavailable when there is insufficient history. Budget filters can hide charges if scoped too narrowly, so distinguish account-wide oversight from a project's filtered view.

Budget **actions** are separately configured responses with permissions and operational impact; an email notification alone does not stop resources. Even an action is not a universal guaranteed spend cap. Savings commitments, storage, snapshots, transfer, retained logs, taxes, or other charges may remain after compute stops. Free Tier eligibility/credits are account-specific and do not promise no bill. Verify current pricing, budget/action/notification charges, and alert delivery requirements before live setup.

**Account/cost guardrail:** required work is local-only and zero spend. Do not create budgets, SNS topics, CloudWatch alarms, trails, Config recorders, Security Hub standards, or any workload. Do not enable paid services just to tick a checklist. This lesson provides no live mutation procedure. Future live work requires explicit account/role/Region verification, billing-owner approval, a price estimate, alert recipient confirmation, and retention/cleanup ownership before changes. `ap-southeast-1` remains a workload design reference; billing has its own scope and service-specific regional behavior.

## Part 3 — Required local synthetic cost exercise

Use [account-cost-guardrails.md](account-cost-guardrails.md) as a local worksheet. Keep the original template; record answers in a private copy with synthetic labels only.

Assume a fictional monthly budget target of **20 synthetic USD**, current actual spend **12**, and forecast spend **24**. Draft actual notifications at **50%**, **80%**, and **100%**, and a forecast notification at **100%**. These numbers teach arithmetic, not current AWS prices or a recommended deployment budget.

| Test | Calculation | Expected local decision |
|---|---|---|
| Actual 50% | 20 × 0.50 = 10; 12 ≥ 10 | Threshold crossed |
| Actual 80% | 20 × 0.80 = 16; 12 < 16 | Not crossed |
| Actual 100% | 20 × 1.00 = 20; 12 < 20 | Not crossed |
| Forecast 100% | 24 ≥ 20 | Threshold crossed if forecast is available |

For each crossed threshold, record a synthetic recipient such as `billing-owner@example.invalid`, a backup owner, and a response: acknowledge, inspect scope/usage privately, pause further planned changes, and propose a reviewed remediation. Never automatically delete production data. For an unavailable forecast, record **unknown**, not “safe”. Describe why an account-wide alert and an ERP-filtered view should coexist.

These are mathematical threshold decisions; they do not prove an AWS alert was sent or reproduce notification scheduling, update latency, or repeated-notification behavior.

## Part 4 — CIS-oriented account review

A benchmark has a version, scope, evidence, and assessment procedure. AWS Security Hub CSPM maps supported CIS AWS Foundations versions to controls; version mappings and service coverage evolve. This small educational review is **not** a full benchmark assessment, certification, or proof of account compliance. Do not claim a control passes because a lesson checkbox is checked.

Evaluate this fictional evidence:

| Area | Synthetic evidence | Local finding / next step |
|---|---|---|
| Root MFA | Exercise states MFA configured; no live inspection | Supported only by scenario; live state unverified |
| Root access keys | Inventory says one root key exists | High-risk finding; owner proposes reviewed removal, never paste key |
| Workforce access | Assignment uses broad admin permissions | Review task needs and least privilege; no automatic privilege changes |
| Recovery/security contact | No evidence provided | Unknown; ask owner for a private review |
| Audit coverage | No trail/retention evidence | Unknown; request coverage/retention design and estimate cost first |
| Billing alerts | Recipient named, delivery not tested | Design exists; delivery and live scope unverified |

In your worksheet, record **scenario-supported / finding / unknown / not applicable with justification**, evidence source, owner, and next review step. Choose and record the benchmark version to study from the current official mapping. Do not invent control IDs or treat this short list as all CIS requirements. A real assessment must use the selected version's full procedures and actual authorized evidence.

## Learner-owned architecture practice

Draw your own billing and response flow; no diagram is generated for you.

- [ ] Separate account-wide billing scope from ERP project filters and workload Region.
- [ ] Show actual and forecast data entering budget evaluation with a delay label.
- [ ] Route alerts to a human primary and backup owner; distinguish email from optional SNS.
- [ ] Show a response/approval step and explicitly state that notifications do not stop spend.
- [ ] Mark independent security-evidence collection and unknown evidence states.
- [ ] Mark retention, residual-cost review, and cleanup ownership before any future live work.

**Decision prompt:** why is “budget = 0” insufficient to guarantee zero spend? Explain why local-only practice is the required zero-spend control in this curriculum.

## Verification and expected evidence

Compare your worksheet with the arithmetic table: two crossed thresholds, two not crossed, with forecast availability explicitly conditional. Find one high-risk root-key issue and preserve all unknown evidence as unknown. Review a benchmark version and record the official reference, without enabling Security Hub. Open [day-05.html](day-05.html); answer all five questions, check explanations, reload, and reset only this day's progress. Local evidence cannot verify a real bill, root MFA, alert delivery, benchmark compliance, or deployment readiness.

## Definition of done

- [ ] Worksheet includes scope, four threshold decisions, owners, responses, and delayed-data risk.
- [ ] CIS-oriented findings distinguish synthetic evidence from unknown live state.
- [ ] Your architecture drawing satisfies all six checks.
- [ ] Quiz score is at least 4/5 with reviewed explanations.
- [ ] No account changes, login, spend, or new cloud resources were required. Remove only disposable local scratch work when finished; retain synthetic learning notes if useful.

## Key takeaways

Billing access and workload access are separate. Alerts inform an owner; they do not guarantee a cap. Missing evidence stays unknown. A synthetic review teaches reasoning and cannot certify a real account.

## Official references

- [Managing costs with AWS Budgets](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html)
- [AWS Budgets best practices](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-best-practices.html)
- [AWS Budgets pricing](https://aws.amazon.com/aws-cost-management/aws-budgets/pricing/)
- [Managing access permissions for Billing](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/control-access-billing.html)
- [CloudWatch estimated billing charges alarm](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/monitor_estimated_charges_with_cloudwatch.html)
- [CIS AWS Foundations mappings in Security Hub CSPM](https://docs.aws.amazon.com/securityhub/latest/userguide/cis-aws-foundations-benchmark.html)

Revalidate pricing, supported benchmark versions, console labels, alert latency, and account-specific eligibility before live changes.

## Next lesson

[Week 02 · Day 06 — VPC Fundamentals & CIDR Subnetting Calculations](../../week-02-networking/day-06/day-06-notes.md) *(Planned; exact final path reserved for the Week 02 task.)* · [Week 01 overview](../README.md)
