# Custom Metrics, Metric Filters & Composite Alarms

Week 07 · Day 32 · 60 minutes · Quiz target 4/5

## Learning outcomes

- Define metric units, dimensions, periods and a valid request denominator.
- Model error-rate and volume child alarms plus a composite rule.
- Distinguish missing telemetry from zero errors and notification delivery.

## 60-minute learning plan

00–15 concepts; 15–35 local hands-on; 35–45 learner drawing; 45–55 verification/failure reasoning; 55–60 quiz and corrections.

## Safety, cost and cleanup

**Required path: local-only, synthetic, zero cloud spend.** Use an editor, browser and Node.js >=18, running commands from repository root. No account, credentials, SDK, package installation, live resource or external notification is required. The fixture is a teaching model, not a service API payload. `ap-southeast-1` is a design reference. Never log authorization headers, passwords, presigned URLs, real invoices, email addresses or Slack webhooks; redact at the source and restrict telemetry access.

**Optional live CloudWatch, CloudTrail, X-Ray and Slack/email integrations are potentially billable and outside the required procedure.** Before separately authorized live work verify account/role identity, Region, least-privilege permissions, current availability, pricing/quotas, budget, expiry and cleanup owner. CloudWatch ingestion, retention, Insights bytes scanned, dashboard refresh queries, custom metric cardinality and alarms can cost money. CloudTrail trail/data-event/Lake ingestion, queries, storage, S3/KMS and X-Ray recording/retrieval plus collector compute/networking can cost money. SNS email delivery and Slack integration dependencies can incur charges even if a connector has no additional fee; revalidate provider plans and current prices. Budget alerts and credits are not spend caps. No live commands or notification sends are supplied.

**Cleanup boundary:** reset only this day's quiz and discard your own local scratch evidence when no longer needed. For separately authorized live work stop telemetry emitters and test alert actions first; remove only dedicated lab dashboards, alarms, metric filters, log groups and exporters/collectors. Remove dedicated SNS subscriptions/topics and chat configurations; revoke any dedicated webhook through its owner without exposing it. Inventory residual custom metrics, logs, trace retention, S3 objects/versions, KMS keys and compute/network costs. CloudTrail trails, Lake stores and audit retention are security records: preserve required evidence, obtain the audit owner's retention decision and remove only authorized dedicated lab resources; never disable shared governance trails. Deleting a dashboard does not remove its logs, metrics or alerts. Verify residual inventory/charges; this lesson performs no cloud cleanup.

## Focused concepts and trade-offs

A custom metric is a numeric time series identified by namespace/name and dimensions, with a unit and timestamp. Prefer bounded dimensions such as service/environment; requestId, traceId and customer IDs explode cardinality and cost. A metric filter transforms matching incoming logs into measurements; it is not a historical Insights query and does not backfill old logs. For this contract `{ $.event = "request.completed" && $.status >= 500 }` emits Count=1 per matching event. A separate request counter is required for the denominator; use the same population and period. Do not add both application and filter counters for the same completion.

Choose 60-second periods, Sum counts, errorRate=100*errors/requests, error alarm >50%, volume alarm requests>=3, 1 of 1 evaluation periods and a composite ALARM(ErrorRateHigh) AND ALARM(EnoughTraffic). A composite evaluates child alarm states, not raw metrics. These illustrative thresholds are deliberately noisy and not production SLOs; production choices need traffic baselines, M-of-N windows, sustained symptoms and response owners.

The local model maps absent counts to INSUFFICIENT_DATA, not zero. These are worksheet outcomes, not actual composite state transitions: if children are INSUFFICIENT_DATA, an ALARM-only boolean expression can evaluate false while a separate missing-telemetry alert must still fire. Configure that independent path; do not rely on the composite to detect no data. A separate heartbeat signal detects telemetry loss; CloudWatch missing-data settings and metric emission defaults must be configured deliberately. With dimensional metric filters, do not assume a default zero value will fill quiet periods. Adding a minimum-volume gate can mask real low-volume failures, so document that trade-off. Alarm state changes and successful notification delivery are separate observations.

## Required local hands-on

Use the shared [synthetic observability fixture](../examples/observability-fixtures.json). Run from repository root with Node.js >=18.

1. Derive each minute of request/error counts from logs and compare them with metricWindows. Predict ALARM, OK and missing-data behavior.
2. Execute the state model, then change thresholds privately to see the low-volume trade-off. The script is not the CloudWatch alarm evaluator.
3. Write a metric contract: namespace ERP/Lab, Requests/Errors Count, dimensions service/environment, error rate Percent, period/statistic, missing-data policy, evaluation windows and alert owner.

```sh
node <<'JS'
const fs=require('node:fs'),assert=require('node:assert/strict');
const f=JSON.parse(fs.readFileSync('labs/week-07-observability/examples/observability-fixtures.json','utf8'));
assert.equal(f.synthetic,true);
const states=f.metricWindows.map(w=>{
 const missing=w.requests===null || w.errors===null;
 if(missing)return 'INSUFFICIENT_DATA';
 const rate=w.requests>0?100*w.errors/w.requests:0;
 const error=rate>f.metricPolicy.errorRateThresholdPercent;
 const volume=w.requests>=f.metricPolicy.minimumRequests;
 return error && volume?'ALARM':'OK';
});
assert.deepEqual(states,['ALARM','OK','INSUFFICIENT_DATA']);
for(const w of f.metricWindows.filter(w=>w.requests!==null)) {
 const rows=f.logs.filter(x=>x.timestamp.slice(11,16)===w.minute);
 assert.equal(rows.length,w.requests);assert.equal(rows.filter(x=>x.status>=500).length,w.errors);
}
assert.equal(f.metricWindows[2].heartbeat,false);
console.log('PASS metrics: ALARM, OK, INSUFFICIENT_DATA; first-minute errors 2/3; heartbeat missing');
JS
```

## Learner-owned architecture exercise

Draw this yourself on paper or in your own tool; no completed diagram is supplied. Acceptance checklist:

- [ ] Draw separate request/error counters, metric filters and their low-cardinality dimensions.
- [ ] Draw both child alarms, composite gate and a separate heartbeat/no-data investigation path.
- [ ] Add the notification boundary and explain minimum-volume suppression versus missed low-volume incidents.

## Verification and expected evidence

Expected: `PASS metrics: ALARM, OK, INSUFFICIENT_DATA; first-minute errors 2/3; heartbeat missing`. Save predictions, command output and the limits of each assertion in a synthetic worksheet. These checks validate local fixture logic only: no CloudWatch engine, metric ingestion/evaluator, CloudTrail coverage/integrity, OTLP exporter, X-Ray sampling/backend, SNS delivery or Slack/email integration was exercised. No local result proves live permissions, availability, compliance, current pricing or production readiness.

Run `node scripts/check-curriculum.mjs` for static curriculum checks. Later unfinished days can keep the global check red; retain the exact next link.

## Definition of done

- [ ] Complete the exercise and explain all assertions and one failure/coverage gap.
- [ ] Save your synthetic worksheet, output and learner-created drawing.
- [ ] Score at least 4/5 in the [standalone quiz](day-32.html), explain corrections, reload to verify saved state and reset only this day.
- [ ] Identify optional live cost, retention, response and cleanup owners without deploying or sending anything.

## Key takeaways

A useful alarm needs a sound denominator, explicit missing-data behavior and a response; composite logic alone does not ensure delivery.

## Official references

- [Metric filters](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/MonitoringLogData.html)
- [Metric filter pattern syntax](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/FilterAndPatternSyntaxForMetricFilters.html)
- [Composite alarms](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Create_Composite_Alarm.html)
- [Missing data and evaluation](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/AlarmThatSendsEmail.html)

Revalidate pricing, quotas, console labels, Region availability and support timelines before optional live work.

## Next lesson

[Week 07 index](../README.md) · [Next: Day 33](../day-33/day-33-notes.md).
