# Distributed Tracing with AWS X-Ray & OpenTelemetry

Week 07 · Day 34 · 60 minutes · Quiz target 4/5

## Learning outcomes

- Relate trace IDs, span IDs, parents and propagation across ERP calls.
- Calculate root/child durations without double-counting nested spans.
- Explain sampling/export boundaries and the OpenTelemetry-to-X-Ray design.

## 60-minute learning plan

00–15 concepts; 15–35 local hands-on; 35–45 learner drawing; 45–55 verification/failure reasoning; 55–60 quiz and corrections.

## Safety, cost and cleanup

**Required path: local-only, synthetic, zero cloud spend.** Use an editor, browser and Node.js >=18, running commands from repository root. No account, credentials, SDK, package installation, live resource or external notification is required. The fixture is a teaching model, not a service API payload. `ap-southeast-1` is a design reference. Never log authorization headers, passwords, presigned URLs, real invoices, email addresses or Slack webhooks; redact at the source and restrict telemetry access.

**Optional live CloudWatch, CloudTrail, X-Ray and Slack/email integrations are potentially billable and outside the required procedure.** Before separately authorized live work verify account/role identity, Region, least-privilege permissions, current availability, pricing/quotas, budget, expiry and cleanup owner. CloudWatch ingestion, retention, Insights bytes scanned, dashboard refresh queries, custom metric cardinality and alarms can cost money. CloudTrail trail/data-event/Lake ingestion, queries, storage, S3/KMS and X-Ray recording/retrieval plus collector compute/networking can cost money. SNS email delivery and Slack integration dependencies can incur charges even if a connector has no additional fee; revalidate provider plans and current prices. Budget alerts and credits are not spend caps. No live commands or notification sends are supplied.

**Cleanup boundary:** reset only this day's quiz and discard your own local scratch evidence when no longer needed. For separately authorized live work stop telemetry emitters and test alert actions first; remove only dedicated lab dashboards, alarms, metric filters, log groups and exporters/collectors. Remove dedicated SNS subscriptions/topics and chat configurations; revoke any dedicated webhook through its owner without exposing it. Inventory residual custom metrics, logs, trace retention, S3 objects/versions, KMS keys and compute/network costs. CloudTrail trails, Lake stores and audit retention are security records: preserve required evidence, obtain the audit owner's retention decision and remove only authorized dedicated lab resources; never disable shared governance trails. Deleting a dashboard does not remove its logs, metrics or alerts. Verify residual inventory/charges; this lesson performs no cloud cleanup.

## Focused concepts and trade-offs

A trace groups causally related spans. Each span has a traceId, spanId, optional parent, operation, timing and status. Propagate context through HTTP and messaging adapters; asynchronous processing may use links depending on the causal model. Correlate logs with traceId/spanId without treating those identifiers as trusted authorization. The fixture uses simplified numeric offsets and is not OTLP, an X-Ray segment document or an instrumentation implementation.

The root takes 900 ms; its nested database-client span takes 750 ms. Adding them produces 1650 ms and double-counts overlap. In this strictly nested, single-child model the residual is 150 ms, which is not proof of CPU time. Real traces can overlap, omit work or cross clocks; investigate critical paths and instrumentation before attributing cause. An ERROR database-client span suggests a useful investigation pivot but does not itself prove database server failure.

OpenTelemetry supplies instrumentation, context propagation, SDK processing and export conventions. A collector can batch/filter/export to an optional backend such as X-Ray; the backend stores/queries traces. Sampling controls overhead and storage but can omit failures; missing spans may also mean propagation breaks, exporter loss or retention. Do not compute the true population error rate from a sampled trace subset. As of the official migration guidance checked for this lesson, AWS recommends OpenTelemetry for new instrumentation; legacy X-Ray SDK/daemon entered maintenance in February 2026. Revalidate the support timeline before implementation.

## Required local hands-on

Use the shared [synthetic observability fixture](../examples/observability-fixtures.json). Run from repository root with Node.js >=18.

1. Find the trace associated with req-b and predict root, child and residual duration. Check parent linkage and that the child fits inside its parent.
2. Run the timing assertions. Remove a child in a private copy and explain why absence of a span does not prove the dependency was never called.
3. Write a proposed instrumentation seam: HTTP/message propagation, safe attributes, sampling choice, bounded collector buffers, exporter error telemetry and access/retention. No collector is run or backend contacted.

```sh
node <<'JS'
const fs=require('node:fs'),assert=require('node:assert/strict');
const f=JSON.parse(fs.readFileSync('labs/week-07-observability/examples/observability-fixtures.json','utf8'));
assert.equal(f.synthetic,true);
const traceId=f.logs.find(x=>x.requestId==='req-b').traceId;
const spans=f.spans.filter(x=>x.traceId===traceId);
const root=spans.find(x=>x.parentSpanId===null),child=spans.find(x=>x.parentSpanId===root.spanId);
assert.equal(spans.length,2);assert.equal(root.endMs-root.startMs,900);
assert.equal(child.endMs-child.startMs,750);
assert.ok(child.startMs>=root.startMs && child.endMs<=root.endMs);
assert.equal((root.endMs-root.startMs)-(child.endMs-child.startMs),150);
assert.equal(child.status,'ERROR');
assert.equal(new Set(spans.map(x=>x.spanId)).size,spans.length);
console.log('PASS trace: root 900ms, nested child 750ms, residual 150ms; req-b correlated');
JS
```

## Learner-owned architecture exercise

Draw this yourself on paper or in your own tool; no completed diagram is supplied. Acceptance checklist:

- [ ] Draw request entry, context propagation, API span and database-client child span yourself.
- [ ] Draw proposed OpenTelemetry instrumentation/collector/exporter and optional X-Ray storage as separate responsibilities.
- [ ] Mark sampling, redaction, dropped-export visibility and the log-correlation pivot; label fixture-only timing.

## Verification and expected evidence

Expected: `PASS trace: root 900ms, nested child 750ms, residual 150ms; req-b correlated`. Save predictions, command output and the limits of each assertion in a synthetic worksheet. These checks validate local fixture logic only: no CloudWatch engine, metric ingestion/evaluator, CloudTrail coverage/integrity, OTLP exporter, X-Ray sampling/backend, SNS delivery or Slack/email integration was exercised. No local result proves live permissions, availability, compliance, current pricing or production readiness.

Run `node scripts/check-curriculum.mjs` for static curriculum checks. Later unfinished days can keep the global check red; retain the exact next link.

## Definition of done

- [ ] Complete the exercise and explain all assertions and one failure/coverage gap.
- [ ] Save your synthetic worksheet, output and learner-created drawing.
- [ ] Score at least 4/5 in the [standalone quiz](day-34.html), explain corrections, reload to verify saved state and reset only this day.
- [ ] Identify optional live cost, retention, response and cleanup owners without deploying or sending anything.

## Key takeaways

Traces connect request work and timing; propagation, overlap, sampling and export health determine how much the evidence can tell you.

## Official references

- [OpenTelemetry traces](https://opentelemetry.io/docs/concepts/signals/traces/)
- [Context propagation](https://opentelemetry.io/docs/concepts/context-propagation/)
- [AWS migration to OpenTelemetry](https://docs.aws.amazon.com/xray/latest/devguide/xray-sdk-migration.html)

Revalidate pricing, quotas, console labels, Region availability and support timelines before optional live work.

## Next lesson

[Week 07 index](../README.md) · [Next: Day 35](../day-35/day-35-notes.md).
