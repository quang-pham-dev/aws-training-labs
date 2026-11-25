# Week 07 — Observability and auditing

Five notes and standalone quizzes are available. Required work uses a single synthetic ERP incident fixture and Node.js >=18 plus an editor/browser; no AWS account, credentials, live resources or external messages. Draw your own architecture; no diagram is supplied.

| Day | Notes | Standalone quiz |
|---|---|---|
| 31 | [Centralized Structured Logging with CloudWatch Logs Insights](day-31/day-31-notes.md) | [Day 31 quiz](day-31/day-31.html) |
| 32 | [Custom Metrics, Metric Filters & Composite Alarms](day-32/day-32-notes.md) | [Day 32 quiz](day-32/day-32.html) |
| 33 | [AWS CloudTrail: Governance, Compliance & Security Auditing](day-33/day-33-notes.md) | [Day 33 quiz](day-33/day-33.html) |
| 34 | [Distributed Tracing with AWS X-Ray & OpenTelemetry](day-34/day-34-notes.md) | [Day 34 quiz](day-34/day-34.html) |
| 35 | [Central Observability Dashboard & Alerting to Slack/Email](day-35/day-35-notes.md) | [Day 35 quiz](day-35/day-35.html) |

## Local deliverable and verification

Read [observability-fixtures.json](examples/observability-fixtures.json): request-completion logs, metric policy/windows, simplified audit events, nested spans and notification attempts. These are teaching shapes, not importable CloudWatch/CloudTrail/OTLP API payloads. Each day contains an executable Node assertion exercise; run it from repository root. Expected evidence: 6 completions/2 errors, first-minute 2/3 error fraction, ALARM/OK/INSUFFICIENT_DATA windows, 2 management/1 data audit events with a denied stop, a 900 ms trace with a nested 750 ms child, and separate delivery failures/recovery transitions.

Save a private synthetic incident worksheet, metric contract, evidence coverage table, dashboard specification and alert runbook with human acknowledgement/escalation. Queue/dependency widgets are proposals with missing sources, not observed data. Complete each learner drawing and quiz (target 4/5), verify reload persistence and reset scope. Quizzes have no external scripts or fetch dependency. Run `node scripts/check-curriculum.mjs`; later tasks may leave the full-curriculum checker red. Local assertions are not proof of live service behavior, coverage, delivery or billing.

## Safety, cost and cleanup

**Required path: local-only, synthetic, zero cloud spend.** Use an editor, browser and Node.js >=18, running commands from repository root. No account, credentials, SDK, package installation, live resource or external notification is required. The fixture is a teaching model, not a service API payload. `ap-southeast-1` is a design reference. Never log authorization headers, passwords, presigned URLs, real invoices, email addresses or Slack webhooks; redact at the source and restrict telemetry access.

**Optional live CloudWatch, CloudTrail, X-Ray and Slack/email integrations are potentially billable and outside the required procedure.** Before separately authorized live work verify account/role identity, Region, least-privilege permissions, current availability, pricing/quotas, budget, expiry and cleanup owner. CloudWatch ingestion, retention, Insights bytes scanned, dashboard refresh queries, custom metric cardinality and alarms can cost money. CloudTrail trail/data-event/Lake ingestion, queries, storage, S3/KMS and X-Ray recording/retrieval plus collector compute/networking can cost money. SNS email delivery and Slack integration dependencies can incur charges even if a connector has no additional fee; revalidate provider plans and current prices. Budget alerts and credits are not spend caps. No live commands or notification sends are supplied.

**Cleanup boundary:** reset only this day's quiz and discard your own local scratch evidence when no longer needed. For separately authorized live work stop telemetry emitters and test alert actions first; remove only dedicated lab dashboards, alarms, metric filters, log groups and exporters/collectors. Remove dedicated SNS subscriptions/topics and chat configurations; revoke any dedicated webhook through its owner without exposing it. Inventory residual custom metrics, logs, trace retention, S3 objects/versions, KMS keys and compute/network costs. CloudTrail trails, Lake stores and audit retention are security records: preserve required evidence, obtain the audit owner's retention decision and remove only authorized dedicated lab resources; never disable shared governance trails. Deleting a dashboard does not remove its logs, metrics or alerts. Verify residual inventory/charges; this lesson performs no cloud cleanup.

## Navigation

[Curriculum](../../docs/README.md) · [Previous: Day 30](../week-06-messaging/day-30/day-30-notes.md) · [Next: Day 36](../week-08-containers/day-36/day-36-notes.md).
