# Event Routing & Choreography with Amazon EventBridge

Week 06 · Day 28 · 60 minutes · Quiz target 4/5

## Learning outcomes

- Match source, detail-type and nested event fields against a narrow local pattern.
- Design versioned event contracts and independent choreography without feedback loops.
- Separate EventBridge target delivery from downstream business processing.

## 60-minute learning plan

00–15 concepts; 15–35 local hands-on; 35–45 learner drawing; 45–55 verification and failure reasoning; 55–60 quiz and corrections.

## Safety, cost and cleanup

**Required path: local-only, synthetic, zero cloud spend.** Use an editor, browser and Node.js >=22.18 for native TypeScript execution (Node >=18 suffices for Days 26–29). No dependency installation, AWS account, credentials, SDK, database server or cloud resources are required. Run commands from repository root. `ap-southeast-1` is a design reference only. Keep fixtures and worksheets synthetic. Architecture drawings are learner-owned.

**Optional live SQS/SNS/EventBridge work is potentially billable and outside this procedure.** Before separately authorized work, verify account/role identity, Region, least-privilege permissions, current service/target availability, pricing, quotas, budget, expiry and cleanup owner. SQS requests, SNS publications/deliveries, EventBridge events/targets, KMS, logs, transfer and optional networking can incur charges. Credits and budget alerts are not spend caps. No live commands are supplied or required.

**Cleanup boundary:** reset only this day's quiz and discard your own scratch files; all local models are in-memory. For separately authorized live work, stop producers first, disable dedicated rules/subscriptions, drain or retain evidence as agreed, then remove only dedicated lab topics, subscriptions, queues/DLQs and event buses/rules/targets. Review archives/replays, logs, retained messages, keys and network dependencies separately for residual billing/retention. Preserve shared resources and business data; verify inventory and residual charges. This lesson executes no cleanup operation.

## Focused concepts and trade-offs

EventBridge routes events to targets using patterns. Pattern fields constrain the event; omitted fields are not filters. In this lesson source, detail-type and nested schemaVersion/status must all match, while each exact-value array offers alternatives. The local matcher supports only this explicit equality subset, not numeric operators, wildcards, arrays in event data, exists, anything-but or the complete EventBridge syntax.

An event states a fact such as InvoiceApproved, whereas a command asks a specific capability to act. In choreography, audit and notification react independently to a versioned event rather than a coordinator executing every step. Define schema ownership, correlation IDs, business operation IDs, tenant authorization and compatibility rules. Routing a matching event does not validate its business truth or authorize its tenant.

A rule target accepting an event is not proof that a consumer committed a business effect. Failed delivery can trigger the rule target retry policy/DLQ; a queue consumer needs its own retries and DLQ after queue acceptance. Check the precise EventBridge product/resource mode: event buses, Pipes and Scheduler have distinct configuration and error contracts. This lesson discusses event-bus rule patterns; no universal retry defaults are assumed.

Event-driven flows need bounded feedback: a handler should not publish the same matching event forever. Use distinct outcome types/sources, schema contracts, idempotency and alarms on loops/backlog. Choreography trades loose coupling for harder end-to-end tracing, ordering and compensation. A saga/orchestrator may be clearer when a business process needs explicit multi-step state. This fixture has no bus, archive/replay, managed retries or ordering guarantee.

## Required local hands-on

1. Predict which synthetic events match the explicit pattern. Run positive and wrong-source/type/version/status/missing-detail cases. Preserve the original fixture.
2. Route accepted events to two separate local target arrays. Record that delivery copies are independent and no invoice business effect has run.
3. Write a contract table for InvoiceApproved v1 and a future version. Add correlation and stable operation identity, consumer compatibility, duplicate handling and loop prevention. Compare choreography with an orchestrator for a compensation-heavy workflow.

```sh
node <<'JS'
const assert=require('node:assert/strict');
const pattern={source:['training.erp'],'detail-type':['InvoiceApproved'],
 detail:{schemaVersion:[1],status:['APPROVED']}};
const event={id:'evt-101',source:'training.erp','detail-type':'InvoiceApproved',
 detail:{schemaVersion:1,status:'APPROVED',tenantId:'demo-a',operationId:'approve-101-v1'}};
function matches(p,e) {
 if(!e || typeof e!=='object' || Array.isArray(e))return false;
 return Object.entries(p).every(([k,want])=>Array.isArray(want)
   ? Object.hasOwn(e,k) && want.includes(e[k]) : matches(want,e[k]));
}
assert.equal(matches(pattern,event),true);
for(const bad of [{...event,source:'other.erp'},{...event,'detail-type':'InvoiceDrafted'},
 {...event,detail:{...event.detail,schemaVersion:2}},
 {...event,detail:{...event.detail,status:'DRAFT'}},{source:'training.erp','detail-type':'InvoiceApproved'}])
 assert.equal(matches(pattern,bad),false);
assert.equal(matches(pattern,{...event,extra:'ignored'}),true);
const audit=[],notify=[];
if(matches(pattern,event))for(const target of [audit,notify])target.push(structuredClone(event));
notify[0].detail.status='LOCAL-COPY';assert.equal(audit[0].detail.status,'APPROVED');
assert.equal(event.detail.status,'APPROVED');
console.log('PASS routing: 1 match, 5 rejections, omitted field ignored, 2 independent target copies');
JS
```

## Learner-owned architecture exercise

Draw your own architecture on paper or in your own drawing tool. No completed diagram is supplied or generated. Acceptance checklist:

- [ ] Draw your event producer, bus/rule pattern, two queue targets and independent handlers.
- [ ] Label v1 contract, correlation/operation identity and a non-matching outcome event to break loops.
- [ ] Mark rule-target delivery DLQ and downstream consumer DLQ as separate failure boundaries.

## Verification and expected evidence

Expected: PASS routing: 1 match, 5 rejections, omitted field ignored, 2 independent target copies. This verifies only the equality subset, not the EventBridge pattern engine or target delivery.

Save predictions, observed output and failure reasoning in a private synthetic worksheet. Run `node scripts/check-curriculum.mjs` for static title/path/link/storage-key checks; later unfinished days may keep the global checker red. No local result proves live delivery, durability, permissions, current pricing or production readiness.

## Definition of done

- [ ] Complete the local exercise and explain every assertion.
- [ ] Save your worksheet and your own architecture drawing.
- [ ] Explain at least one failure case and the managed-service versus simulation boundary.
- [ ] Score at least 4/5 in the [standalone quiz](day-28.html), explain corrections, reload to verify persistence and reset only this day.
- [ ] State the optional live cost/cleanup owner without creating resources.

## Key takeaways

A pattern selects events, a contract explains them, and a consumer still owns validation, authorization and business completion.

## Official references

- [EventBridge patterns](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-event-patterns.html)
- [Creating event patterns](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-create-pattern.html)
- [Rule target retry policy](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-rule-retry-policy.html)
- [Rule target DLQs](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-rule-dlq.html)

Revalidate current pricing, quotas, service availability, console labels and product-specific behavior before live use.

## Next lesson

[Week 06 index](../README.md) · [Next: Day 29](../day-29/day-29-notes.md).
