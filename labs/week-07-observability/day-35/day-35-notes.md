# Central Observability Dashboard & Alerting to Slack/Email

Week 07 · Day 35 · 60 minutes · Quiz target 4/5

## Learning outcomes

- Design a central ERP dashboard that supports specific operational decisions.
- Separate symptom detection, transport delivery, acknowledgement and recovery.
- Correlate the local incident across metrics, logs, traces and audit evidence.

## 60-minute learning plan

00–15 concepts; 15–35 local hands-on; 35–45 learner drawing; 45–55 verification/failure reasoning; 55–60 quiz and corrections.

## Safety, cost and cleanup

**Required path: local-only, synthetic, zero cloud spend.** Use an editor, browser and Node.js >=18, running commands from repository root. No account, credentials, SDK, package installation, live resource or external notification is required. The fixture is a teaching model, not a service API payload. `ap-southeast-1` is a design reference. Never log authorization headers, passwords, presigned URLs, real invoices, email addresses or Slack webhooks; redact at the source and restrict telemetry access.

**Optional live CloudWatch, CloudTrail, X-Ray and Slack/email integrations are potentially billable and outside the required procedure.** Before separately authorized live work verify account/role identity, Region, least-privilege permissions, current availability, pricing/quotas, budget, expiry and cleanup owner. CloudWatch ingestion, retention, Insights bytes scanned, dashboard refresh queries, custom metric cardinality and alarms can cost money. CloudTrail trail/data-event/Lake ingestion, queries, storage, S3/KMS and X-Ray recording/retrieval plus collector compute/networking can cost money. SNS email delivery and Slack integration dependencies can incur charges even if a connector has no additional fee; revalidate provider plans and current prices. Budget alerts and credits are not spend caps. No live commands or notification sends are supplied.

**Cleanup boundary:** reset only this day's quiz and discard your own local scratch evidence when no longer needed. For separately authorized live work stop telemetry emitters and test alert actions first; remove only dedicated lab dashboards, alarms, metric filters, log groups and exporters/collectors. Remove dedicated SNS subscriptions/topics and chat configurations; revoke any dedicated webhook through its owner without exposing it. Inventory residual custom metrics, logs, trace retention, S3 objects/versions, KMS keys and compute/network costs. CloudTrail trails, Lake stores and audit retention are security records: preserve required evidence, obtain the audit owner's retention decision and remove only authorized dedicated lab resources; never disable shared governance trails. Deleting a dashboard does not remove its logs, metrics or alerts. Verify residual inventory/charges; this lesson performs no cloud cleanup.

## Focused concepts and trade-offs

Design a dashboard for decisions: request/error rate with denominator and time range, latency (with population/statistic), queue age/backlog, dependency health and telemetry heartbeat. Add links to logs and traces filtered by service/environment/time; annotate deployments and audit changes separately. The fixture supports only request/error/latency and heartbeat panels; queue/dependency panels remain design proposals with explicit missing sources. Do not invent observed widget data or treat the tiny fixture as a production percentile baseline.

An alarm describes a symptom. Notification transport is a separate state machine: an ALARM does not guarantee email confirmation, provider acceptance, delivery, human acknowledgement or recovery. In the fixture email remains pending confirmation, the first Slack attempt fails, a retry is delivered and a later OK notification is delivered. Retry the same incident/channel with bounded backoff and deduplicate receiver-side; preserve transitions so an OK is not swallowed by a prior ALARM dedupe key. The fixture has only one ALARM and one OK transition. A real incident can recur: include a transition ID or timestamp in the dedupe key so a later ALARM is not suppressed. Monitor the notification path independently and define escalation when acknowledgement is missing.

An optional CloudWatch alarm can notify an SNS topic; email needs a confirmed subscription. A Slack path can use an approved Amazon Q Developer in chat applications integration with SNS, or a separately owned adapter. Channel roles/guardrails and workspace authorization matter; never embed a webhook or grant broad command access for an alert-only lesson. A delivery receipt is not human acknowledgement. A recovery message is a state transition, not proof all customer effects were reconciled.

The incident worksheet should contain onset/scope, 2/3 first-minute failures, req-b trace pivot, denied audit action with causation unproven, telemetry loss at 10:02, response owner, runbook, acknowledgement/escalation deadline, mitigation and recovery validation. Quiet logs after telemetry loss cannot establish recovery. Use a synthetic tabletop; no real notification is sent.

## Required local hands-on

Use the shared [synthetic observability fixture](../examples/observability-fixtures.json). Run from repository root with Node.js >=18.

1. Build a private dashboard specification table: panel/question, source, unit/statistic, time range, missing-data label, cost budget, owner and drill-down. Mark unsupported panels as design-only.
2. Run the delivery model. Compare four delivery attempts with distinct successful state transitions and identify the unconfirmed email.
3. Write an incident runbook with detection, failed-channel retry/fallback, human acknowledgement deadline, escalation, evidence preservation and recovery checks. Correlate Days 31–34 without asserting the denied audit event caused the errors.

```sh
node <<'JS'
const fs=require('node:fs'),assert=require('node:assert/strict');
const f=JSON.parse(fs.readFileSync('labs/week-07-observability/examples/observability-fixtures.json','utf8'));
assert.equal(f.synthetic,true);
const delivered=new Set(),failures=[],pending=[];
for(const e of f.alertEvents){
 const key=[e.incidentId,e.channel,e.state].join(':');
 if(e.delivery==='delivered')delivered.add(key);
 else if(e.delivery==='failed')failures.push(key);
 else pending.push(key);
}
assert.equal(f.alertEvents.length,4);assert.equal(delivered.size,2);
assert.ok(delivered.has('inc-demo:slack:ALARM'));assert.ok(delivered.has('inc-demo:slack:OK'));
assert.equal(failures.length,1);assert.equal(pending.length,1);
assert.ok(!delivered.has('inc-demo:email:ALARM'));
assert.equal(f.metricWindows[2].heartbeat,false);
console.log('PASS alerting: 4 attempts, 2 delivered transitions, 1 failed Slack, 1 pending email; no acknowledgement evidence');
JS
```

## Learner-owned architecture exercise

Draw this yourself on paper or in your own tool; no completed diagram is supplied. Acceptance checklist:

- [ ] Draw central metric widgets with time/source labels and log/trace/audit drill-down paths.
- [ ] Draw composite symptom detection, SNS, optional Slack/email adapters, retry/fallback and human acknowledgement/escalation.
- [ ] Show heartbeat loss separately from recovery, preserve ALARM/OK transitions and assign cost/retention/cleanup owners.

## Verification and expected evidence

Expected: `PASS alerting: 4 attempts, 2 delivered transitions, 1 failed Slack, 1 pending email; no acknowledgement evidence`. Save predictions, command output and the limits of each assertion in a synthetic worksheet. These checks validate local fixture logic only: no CloudWatch engine, metric ingestion/evaluator, CloudTrail coverage/integrity, OTLP exporter, X-Ray sampling/backend, SNS delivery or Slack/email integration was exercised. No local result proves live permissions, availability, compliance, current pricing or production readiness.

Run `node scripts/check-curriculum.mjs` for static curriculum checks. Later unfinished days can keep the global check red; retain the exact next link.

## Definition of done

- [ ] Complete the exercise and explain all assertions and one failure/coverage gap.
- [ ] Save your synthetic worksheet, output and learner-created drawing.
- [ ] Score at least 4/5 in the [standalone quiz](day-35.html), explain corrections, reload to verify saved state and reset only this day.
- [ ] Identify optional live cost, retention, response and cleanup owners without deploying or sending anything.

## Key takeaways

An operational dashboard connects evidence to action; alert symptoms, delivery, acknowledgement and recovery each require their own verification.

## Official references

- [CloudWatch dashboards](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Dashboards.html)
- [SNS email subscriptions](https://docs.aws.amazon.com/sns/latest/dg/sns-email-notifications.html)
- [Amazon Q Developer in chat applications](https://docs.aws.amazon.com/chatbot/latest/adminguide/what-is.html)

Revalidate pricing, quotas, console labels, Region availability and support timelines before optional live work.

## Next lesson

[Week 07 index](../README.md) · [Next: Day 36](../../week-08-containers/day-36/day-36-notes.md).
