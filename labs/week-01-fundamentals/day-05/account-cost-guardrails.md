# Account and cost guardrails — local synthetic worksheet

> Week 01 / Day 05 · [Lesson](day-05-notes.md) · [Quiz](day-05.html)

Copy this template to a private local scratch file. All account labels, people, costs, and evidence must remain synthetic. A checked box records design/review work, not an AWS account inspection. No live AWS action is needed or authorized by this worksheet.

## Scope and ownership

- Scenario account label: `SYNTHETIC-TRAINING-ACCOUNT` (never a real account number).
- Workload reference Region: `ap-southeast-1`; billing scope: ______.
- Currency, charge types, period, account/project filters: ______.
- Primary owner: `billing-owner@example.invalid`; backup: ______.
- Review date and selected CIS AWS Foundations benchmark version: ______.
- Evidence boundary: local synthetic review; live state unverified.

## Budget design and arithmetic

Scenario: monthly target 20 synthetic USD, actual 12, forecast 24. Do not interpret these as AWS prices.

| Notification | Threshold amount | Crossed? | Owner response |
|---|---|---|---|
| Actual 50% | ______ | ______ | ______ |
| Actual 80% | ______ | ______ | ______ |
| Actual 100% | ______ | ______ | ______ |
| Forecast 100% | ______ | ______ / unknown if unavailable | ______ |

- [ ] Account-wide oversight remains separate from the ERP-filtered view.
- [ ] Data delay and unavailable forecast are explicit risks.
- [ ] Alert recipients, acknowledgement time, backup, and escalation are designed.
- [ ] Delivery status is “not tested”; a named recipient is not evidence of delivery.
- [ ] Notifications are not a spending cap; actions need separate permissions and approval.
- [ ] Free Tier, credits, and estimated prices are not a zero-bill guarantee.

## CIS-oriented evidence register

Use scenario-supported, finding, unknown, or not applicable with justification. Attach only synthetic evidence and identify next steps; do not copy real security reports.

| Area | Synthetic evidence / source | Status | Owner / next step |
|---|---|---|---|
| Root MFA | Scenario says configured | ______ | ______ |
| Root keys | Scenario inventory reports one key | ______ | ______ |
| Workforce least privilege | Scenario has broad admin assignment | ______ | ______ |
| Recovery/security contacts | None provided | ______ | ______ |
| Audit coverage and retention | None provided | ______ | ______ |
| Billing scope and notification delivery | Recipient named only | ______ | ______ |

- [ ] Benchmark version and official mapping source are recorded.
- [ ] Missing evidence remains unknown; no claim of CIS compliance is made.
- [ ] Proposed remediation has an owner, priority, evidence needed, and approval boundary.

## Future live-work gate — design only

Before separately authorized live work, the account owner must review:

- [ ] Intended account, current caller/role, approved Region, permissions, and billing scope.
- [ ] Current pricing for each service and dependency, including alerts/actions and security tooling.
- [ ] Expected costs, duration, recipients, and response plan; no automatic destructive response.
- [ ] Cleanup owner, retained-data requirements, and residual charges (logs, storage, snapshots, transfer, commitments).
- [ ] Private handling of real identity/billing evidence; no secrets or account identifiers in Git.

Do not enable Budgets, SNS, CloudWatch billing alarms, CloudTrail, Config, or Security Hub to complete this worksheet. No cloud cleanup is needed for the required local exercise. Discard only your own disposable local copy when finished.

## Completion evidence

- Arithmetic explanation: ______.
- Highest-priority synthetic finding and reason: ______.
- Unknown evidence and next owner: ______.
- Why local success is not live-account proof: ______.
- Quiz result (target ≥ 4/5): ______.

References: [AWS Budgets](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html), [Budgets pricing](https://aws.amazon.com/aws-cost-management/aws-budgets/pricing/), [CIS mappings](https://docs.aws.amazon.com/securityhub/latest/userguide/cis-aws-foundations-benchmark.html). Recheck current guidance before live use.
