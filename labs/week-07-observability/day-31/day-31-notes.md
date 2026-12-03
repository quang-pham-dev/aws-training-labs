# Centralized Structured Logging with CloudWatch Logs Insights

Week 07 · Day 31 · 60 minutes · Quiz target 4/5

## Learning outcomes

- Design structured request logs with correlation and redaction boundaries.
- Query synthetic errors locally and translate the intent into Logs Insights QL.
- Distinguish application logs from metrics, traces and audit history.

## 60-minute learning plan

00–15 concepts; 15–35 local hands-on; 35–45 learner drawing; 45–55 verification/failure reasoning; 55–60 quiz and corrections.

## Safety, cost and cleanup

**Required path: local-only, synthetic, zero cloud spend.** Use an editor, browser and Node.js >=18, running commands from repository root. No account, credentials, SDK, package installation, live resource or external notification is required. The fixture is a teaching model, not a service API payload. `ap-southeast-1` is a design reference. Never log authorization headers, passwords, presigned URLs, real invoices, email addresses or Slack webhooks; redact at the source and restrict telemetry access.

**Optional live CloudWatch, CloudTrail, X-Ray and Slack/email integrations are potentially billable and outside the required procedure.** Before separately authorized live work verify account/role identity, Region, least-privilege permissions, current availability, pricing/quotas, budget, expiry and cleanup owner. CloudWatch ingestion, retention, Insights bytes scanned, dashboard refresh queries, custom metric cardinality and alarms can cost money. CloudTrail trail/data-event/Lake ingestion, queries, storage, S3/KMS and X-Ray recording/retrieval plus collector compute/networking can cost money. SNS email delivery and Slack integration dependencies can incur charges even if a connector has no additional fee; revalidate provider plans and current prices. Budget alerts and credits are not spend caps. No live commands or notification sends are supplied.

**Cleanup boundary:** reset only this day's quiz and discard your own local scratch evidence when no longer needed. For separately authorized live work stop telemetry emitters and test alert actions first; remove only dedicated lab dashboards, alarms, metric filters, log groups and exporters/collectors. Remove dedicated SNS subscriptions/topics and chat configurations; revoke any dedicated webhook through its owner without exposing it. Inventory residual custom metrics, logs, trace retention, S3 objects/versions, KMS keys and compute/network costs. CloudTrail trails, Lake stores and audit retention are security records: preserve required evidence, obtain the audit owner's retention decision and remove only authorized dedicated lab resources; never disable shared governance trails. Deleting a dashboard does not remove its logs, metrics or alerts. Verify residual inventory/charges; this lesson performs no cloud cleanup.

## Focused concepts and trade-offs

Logs record discrete events with context; metrics summarize numeric measurements over time; traces connect spans across a request; audit history records actor/API activity. One signal cannot replace all four. Use stable field names, UTC timestamps, service/environment, level, event, requestId and traceId. Correlation IDs aid investigation but are not authorization or business idempotency keys. One request-completion record per request keeps denominators clear; retries or duplicate ingestion can distort counts.

Choose a structured JSON log contract, redact before emission, control access and set retention by data purpose. Free text is harder to aggregate; unlimited retention and noisy debug logs increase exposure and cost. Query a narrow time range and only relevant groups. Dashboard Insights refreshes run more queries. The local filter below uses JavaScript over the complete fixture, not the CloudWatch engine or ingestion pipeline.

## Required local hands-on

Use the shared [synthetic observability fixture](../examples/observability-fixtures.json). Run from repository root with Node.js >=18.

1. Inspect the fixture schema and predict total completions, 5xx failures and failed request IDs before running the command.
2. Run the filter and aggregation. Correlate req-b to its traceId; explain why the log alone cannot prove the database caused the incident.
3. Write a redaction/retention worksheet with allowed fields, excluded sensitive fields, access owner and retention rationale. Translate the filter into the reference query; do not submit it to AWS.

```sh
node <<'JS'
const fs=require('node:fs'),assert=require('node:assert/strict');
const f=JSON.parse(fs.readFileSync('labs/week-07-observability/examples/observability-fixtures.json','utf8'));
assert.equal(f.synthetic,true);
const rows=f.logs.filter(x=>x.service==='invoice-api' && x.event==='request.completed');
const errors=rows.filter(x=>x.status>=500);
assert.equal(rows.length,6);assert.deepEqual(errors.map(x=>x.requestId),['req-b','req-c']);
assert.equal(errors.reduce((n,x)=>n+x.durationMs,0)/errors.length,750);
assert.equal(errors[0].traceId,f.spans[0].traceId);
assert.ok(rows.every(x=>Number.isFinite(Date.parse(x.timestamp))));
assert.ok(rows.every(x=>!('authorization' in x) && !('password' in x)));
console.log('PASS logs: 6 completions, 2 errors, mean error latency 750ms, req-b trace linked');
JS
```

### Reference query — optional live syntax only

```text
fields @timestamp, service, requestId, traceId, status, durationMs
| filter service = "invoice-api" and event = "request.completed" and status >= 500
| stats count(*) as errors, avg(durationMs) as meanErrorMs by bin(1m)
```

This is Logs Insights QL, not metric-filter syntax. If ingested separately with aligned timestamps/fields, the first minute would contain two matching errors with mean 750 ms. No Insights query was executed here; JSON field discovery, permissions, ingestion and billing remain untested.

## Learner-owned architecture exercise

Draw this yourself on paper or in your own tool; no completed diagram is supplied. Acceptance checklist:

- [ ] Draw ERP request emitters, a redaction boundary and centralized log storage.
- [ ] Mark request/trace correlation, access roles, retention and query scope; label all cloud components as proposed.
- [ ] Show how an operator pivots from error logs to a trace without putting request IDs into metric dimensions.

## Verification and expected evidence

Expected: `PASS logs: 6 completions, 2 errors, mean error latency 750ms, req-b trace linked`. Save predictions, command output and the limits of each assertion in a synthetic worksheet. These checks validate local fixture logic only: no CloudWatch engine, metric ingestion/evaluator, CloudTrail coverage/integrity, OTLP exporter, X-Ray sampling/backend, SNS delivery or Slack/email integration was exercised. No local result proves live permissions, availability, compliance, current pricing or production readiness.

Run `node scripts/check-curriculum.mjs` for static curriculum checks. Later unfinished days can keep the global check red; retain the exact next link.

## Definition of done

- [ ] Complete the exercise and explain all assertions and one failure/coverage gap.
- [ ] Save your synthetic worksheet, output and learner-created drawing.
- [ ] Score at least 4/5 in the [standalone quiz](day-31.html), explain corrections, reload to verify saved state and reset only this day.
- [ ] Identify optional live cost, retention, response and cleanup owners without deploying or sending anything.

## Key takeaways

Structured logs provide searchable event context; stable contracts, redaction and bounded queries make that context usable.

## Official references

- [Logs Insights QL](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax.html)
- [CloudWatch Logs data protection](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/mask-sensitive-log-data.html)

Revalidate pricing, quotas, console labels, Region availability and support timelines before optional live work.

## Next lesson

[Week 07 index](../README.md) · [Next: Day 32](../day-32/day-32-notes.md).
