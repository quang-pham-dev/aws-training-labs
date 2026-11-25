# Pub/Sub Notifications with Amazon SNS & Fanout Pattern

Week 06 · Day 27 · 60 minutes · Quiz target 4/5

## Learning outcomes

- Distinguish competing consumers from publish/subscribe fanout.
- Give each independent subscriber its own queue and failure boundary.
- Specify subscription filter scope and raw versus enveloped payload contracts.

## 60-minute learning plan

00–15 concepts; 15–35 local hands-on; 35–45 learner drawing; 45–55 verification and failure reasoning; 55–60 quiz and corrections.

## Safety, cost and cleanup

**Required path: local-only, synthetic, zero cloud spend.** Use an editor, browser and Node.js >=22.18 for native TypeScript execution (Node >=18 suffices for Days 26–29). No dependency installation, AWS account, credentials, SDK, database server or cloud resources are required. Run commands from repository root. `ap-southeast-1` is a design reference only. Keep fixtures and worksheets synthetic. Architecture drawings are learner-owned.

**Optional live SQS/SNS/EventBridge work is potentially billable and outside this procedure.** Before separately authorized work, verify account/role identity, Region, least-privilege permissions, current service/target availability, pricing, quotas, budget, expiry and cleanup owner. SQS requests, SNS publications/deliveries, EventBridge events/targets, KMS, logs, transfer and optional networking can incur charges. Credits and budget alerts are not spend caps. No live commands are supplied or required.

**Cleanup boundary:** reset only this day's quiz and discard your own scratch files; all local models are in-memory. For separately authorized live work, stop producers first, disable dedicated rules/subscriptions, drain or retain evidence as agreed, then remove only dedicated lab topics, subscriptions, queues/DLQs and event buses/rules/targets. Review archives/replays, logs, retained messages, keys and network dependencies separately for residual billing/retention. Preserve shared resources and business data; verify inventory and residual charges. This lesson executes no cleanup operation.

## Focused concepts and trade-offs

SNS publishes to subscribers; SQS consumers poll durable queues. Put a separate queue behind each independent consumer capability, such as audit and invoice notification. Two consumers sharing one queue compete for messages; they do not each receive a guaranteed copy. Fanout decouples subscriber backlog and recovery, while adding deliveries, storage and operational ownership.

A subscription filter selects a subset using message attributes or a JSON message body according to its configured scope. It is routing, not tenant authentication. Changes to a real filter can take time to propagate; the local function switches immediately. A queue policy must allow the intended topic to send, constrained to the intended source; encryption policies must also permit delivery. Those permissions are design work here, not provisioned policies.

By default SNS-to-SQS delivery wraps the published Message in an SNS JSON envelope. Raw message delivery removes that SNS envelope. Explicitly configure the contract and validate once at the boundary; do not parse arbitrary nested JSON until something looks usable. The model uses only raw application JSON and body filtering; it is not either service wire format.

SNS delivery failure to a queue belongs to the subscription delivery retry/DLQ boundary. A consumer failure after the queue accepts a message belongs to SQS visibility/redrive and the worker boundary. One subscriber failing must not make the other subscriber replay its business effects. All subscribers still need idempotency for retries; this model does not emulate delivery policies, signing, IAM, KMS or durability.

## Required local hands-on

1. Publish synthetic APPROVED and DRAFT invoice events to an audit queue and an APPROVED-only notification queue. Assert independent copies and predicted counts.
2. Mutate the notification copy and prove audit/source isolation. Fail notification processing before acknowledgement; leave it queued while audit completes.
3. Compare with two workers sharing one array: only one removes each event. In your worksheet state body-filter scope, raw-delivery configuration, queue permission intent and two distinct DLQ owners.

```sh
node <<'JS'
const assert=require('node:assert/strict');
const audit=[], notifications=[];
const subscriptions=[{queue:audit, accepts:()=>true},
 {queue:notifications, accepts:e=>e.status==='APPROVED'}];
function publish(event) {
 for(const s of subscriptions) if(s.accepts(event)) s.queue.push(structuredClone(event));
}
const approved={eventId:'evt-101',tenantId:'demo-a',invoiceId:'inv-101',status:'APPROVED'};
publish(approved);publish({...approved,eventId:'evt-102',status:'DRAFT'});
assert.deepEqual([audit.length,notifications.length],[2,1]);
notifications[0].status='LOCAL-COPY';
assert.equal(audit[0].status,'APPROVED');assert.equal(approved.status,'APPROVED');
function process(queue,handler) {if(!queue.length)return;handler(queue[0]);queue.shift();}
assert.throws(()=>process(notifications,()=>{throw Error('notification unavailable')}));
const audited=[];while(audit.length)process(audit,e=>audited.push(e.eventId));
assert.deepEqual(audited,['evt-101','evt-102']);assert.equal(notifications.length,1);
const shared=['evt-101'];const workerA=shared.shift(),workerB=shared.shift();
assert.equal(workerA,'evt-101');assert.equal(workerB,undefined);
console.log('PASS fanout 2/1, isolated copies/backlogs, shared queue competes');
JS
```

## Learner-owned architecture exercise

Draw your own architecture on paper or in your own drawing tool. No completed diagram is supplied or generated. Acceptance checklist:

- [ ] Draw one topic and separate audit/notification queues, consumers and consumer DLQs.
- [ ] Label body-filter scope and raw/enveloped contract, intended source permissions and tenant validation.
- [ ] Mark subscription delivery failure separately from consumer processing failure.

## Verification and expected evidence

Expected: PASS fanout 2/1, isolated copies/backlogs, shared queue competes. No SNS publication, SQS delivery, filter propagation or resource-policy validation occurred.

Save predictions, observed output and failure reasoning in a private synthetic worksheet. Run `node scripts/check-curriculum.mjs` for static title/path/link/storage-key checks; later unfinished days may keep the global checker red. No local result proves live delivery, durability, permissions, current pricing or production readiness.

## Definition of done

- [ ] Complete the local exercise and explain every assertion.
- [ ] Save your worksheet and your own architecture drawing.
- [ ] Explain at least one failure case and the managed-service versus simulation boundary.
- [ ] Score at least 4/5 in the [standalone quiz](day-27.html), explain corrections, reload to verify persistence and reset only this day.
- [ ] State the optional live cost/cleanup owner without creating resources.

## Key takeaways

Fanout gives each capability its own work stream; a shared queue balances work among competing consumers.

## Official references

- [SNS to SQS fanout](https://docs.aws.amazon.com/sns/latest/dg/sns-sqs-as-subscriber.html)
- [SNS filtering](https://docs.aws.amazon.com/sns/latest/dg/sns-message-filtering.html)
- [Raw message delivery](https://docs.aws.amazon.com/sns/latest/dg/sns-large-payload-raw-message-delivery.html)
- [SNS delivery retries](https://docs.aws.amazon.com/sns/latest/dg/sns-message-delivery-retries.html)

Revalidate current pricing, quotas, service availability, console labels and product-specific behavior before live use.

## Next lesson

[Week 06 index](../README.md) · [Next: Day 28](../day-28/day-28-notes.md).
