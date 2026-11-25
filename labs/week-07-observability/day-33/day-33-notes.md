# AWS CloudTrail: Governance, Compliance & Security Auditing

Week 07 · Day 33 · 60 minutes · Quiz target 4/5

## Learning outcomes

- Investigate synthetic actor/API/resource events and denied changes.
- Distinguish management event history, trails and selected data events.
- Preserve audit evidence without assuming an event establishes causation or compliance.

## 60-minute learning plan

00–15 concepts; 15–35 local hands-on; 35–45 learner drawing; 45–55 verification/failure reasoning; 55–60 quiz and corrections.

## Safety, cost and cleanup

**Required path: local-only, synthetic, zero cloud spend.** Use an editor, browser and Node.js >=18, running commands from repository root. No account, credentials, SDK, package installation, live resource or external notification is required. The fixture is a teaching model, not a service API payload. `ap-southeast-1` is a design reference. Never log authorization headers, passwords, presigned URLs, real invoices, email addresses or Slack webhooks; redact at the source and restrict telemetry access.

**Optional live CloudWatch, CloudTrail, X-Ray and Slack/email integrations are potentially billable and outside the required procedure.** Before separately authorized live work verify account/role identity, Region, least-privilege permissions, current availability, pricing/quotas, budget, expiry and cleanup owner. CloudWatch ingestion, retention, Insights bytes scanned, dashboard refresh queries, custom metric cardinality and alarms can cost money. CloudTrail trail/data-event/Lake ingestion, queries, storage, S3/KMS and X-Ray recording/retrieval plus collector compute/networking can cost money. SNS email delivery and Slack integration dependencies can incur charges even if a connector has no additional fee; revalidate provider plans and current prices. Budget alerts and credits are not spend caps. No live commands or notification sends are supplied.

**Cleanup boundary:** reset only this day's quiz and discard your own local scratch evidence when no longer needed. For separately authorized live work stop telemetry emitters and test alert actions first; remove only dedicated lab dashboards, alarms, metric filters, log groups and exporters/collectors. Remove dedicated SNS subscriptions/topics and chat configurations; revoke any dedicated webhook through its owner without exposing it. Inventory residual custom metrics, logs, trace retention, S3 objects/versions, KMS keys and compute/network costs. CloudTrail trails, Lake stores and audit retention are security records: preserve required evidence, obtain the audit owner's retention decision and remove only authorized dedicated lab resources; never disable shared governance trails. Deleting a dashboard does not remove its logs, metrics or alerts. Verify residual inventory/charges; this lesson performs no cloud cleanup.

## Focused concepts and trade-offs

CloudTrail supports governance investigation: who made an API request, what action/resource, when, in which Region and with what outcome. Application request logs answer a different question. A denied StopLogging attempt is evidence of an attempted action, not proof logging stopped or a breach succeeded. Correlation in time does not establish that an audit event caused the application errors.

Event history shows the last 90 days of management events per Region; it is not an indefinite archive and does not include data events such as S3 GetObject. Trails can deliver selected events to S3 for longer retention; data-event selectors and CloudTrail Lake have their own coverage/cost/retention decisions. Multi-Region and organization coverage, read/write selection and global-service behavior need deliberate review. Our simplified audit fixture labels categories but is not the AWS event schema or evidence of enabled coverage.

For governance, record actor identity/session context, event ID/time, request outcome, resource, approved-change evidence and reviewer. Preserve raw evidence and a chain of custody with restricted access and retention; integrity validation helps detect changed delivered files when enabled, but does not guarantee every desired event was collected or prove compliance. Separate operator rights from audit-storage administration and never delete shared security records as lab cleanup.

## Required local hands-on

Use the shared [synthetic observability fixture](../examples/observability-fixtures.json). Run from repository root with Node.js >=18.

1. Classify the three events by category and outcome. Predict which are eligible for management event history versus separately selected data-event collection.
2. Run the checks. Investigate audit-b with a synthetic worksheet: actor, time, resource, denial, missing ticket, authorization review and evidence-preservation owner.
3. Write coverage gaps for Region/retention/selectors and distinguish attempted action from successful mutation. Do not treat a JSON fixture or a matching ticket as a compliance certification.

```sh
node <<'JS'
const fs=require('node:fs'),assert=require('node:assert/strict');
const f=JSON.parse(fs.readFileSync('labs/week-07-observability/examples/observability-fixtures.json','utf8'));
assert.equal(f.synthetic,true);
const management=f.auditEvents.filter(x=>x.eventCategory==='Management');
const data=f.auditEvents.filter(x=>x.eventCategory==='Data');
assert.equal(management.length,2);assert.equal(data[0].eventName,'GetObject');
const suspicious=management.filter(x=>x.eventName==='StopLogging' && !x.changeTicket);
assert.equal(suspicious.length,1);assert.equal(suspicious[0].outcome,'AccessDenied');
assert.equal(f.auditEvents.filter(x=>x.eventName==='StopLogging' && x.outcome==='Success').length,0);
assert.equal(management[0].changeTicket,'TRAIN-31');
console.log('PASS audit: 2 management, 1 data; StopLogging denied; no successful stop in fixture');
JS
```

## Learner-owned architecture exercise

Draw this yourself on paper or in your own tool; no completed diagram is supplied. Acceptance checklist:

- [ ] Draw actor/API activity and separate management/data-event collection choices.
- [ ] Draw proposed audit storage, restricted readers, retention and integrity-validation ownership.
- [ ] Mark Region/organization coverage and the incident evidence-preservation boundary; leave production coverage unverified.

## Verification and expected evidence

Expected: `PASS audit: 2 management, 1 data; StopLogging denied; no successful stop in fixture`. Save predictions, command output and the limits of each assertion in a synthetic worksheet. These checks validate local fixture logic only: no CloudWatch engine, metric ingestion/evaluator, CloudTrail coverage/integrity, OTLP exporter, X-Ray sampling/backend, SNS delivery or Slack/email integration was exercised. No local result proves live permissions, availability, compliance, current pricing or production readiness.

Run `node scripts/check-curriculum.mjs` for static curriculum checks. Later unfinished days can keep the global check red; retain the exact next link.

## Definition of done

- [ ] Complete the exercise and explain all assertions and one failure/coverage gap.
- [ ] Save your synthetic worksheet, output and learner-created drawing.
- [ ] Score at least 4/5 in the [standalone quiz](day-33.html), explain corrections, reload to verify saved state and reset only this day.
- [ ] Identify optional live cost, retention, response and cleanup owners without deploying or sending anything.

## Key takeaways

Audit evidence explains attempted and completed API activity within known coverage; it is not a substitute for application telemetry or a compliance verdict.

## Official references

- [CloudTrail event history](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events.html)
- [CloudTrail security practices](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/best-practices-security.html)
- [Log file integrity validation](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-log-file-validation-intro.html)

Revalidate pricing, quotas, console labels, Region availability and support timelines before optional live work.

## Next lesson

[Week 07 index](../README.md) · [Next: Day 34](../day-34/day-34-notes.md).
