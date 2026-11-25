# Resilience: Retry Policies, Exponential Backoff & DLQs

Week 06 · Day 29 · 60 minutes · Quiz target 4/5

## Learning outcomes

- Classify transient versus permanent failures and bound the total attempt budget.
- Calculate capped exponential backoff with injected full jitter without sleeping.
- Design DLQ alarms, diagnosis and controlled redrive with stable operation identity.

## 60-minute learning plan

00–15 concepts; 15–35 local hands-on; 35–45 learner drawing; 45–55 verification and failure reasoning; 55–60 quiz and corrections.

## Safety, cost and cleanup

**Required path: local-only, synthetic, zero cloud spend.** Use an editor, browser and Node.js >=22.18 for native TypeScript execution (Node >=18 suffices for Days 26–29). No dependency installation, AWS account, credentials, SDK, database server or cloud resources are required. Run commands from repository root. `ap-southeast-1` is a design reference only. Keep fixtures and worksheets synthetic. Architecture drawings are learner-owned.

**Optional live SQS/SNS/EventBridge work is potentially billable and outside this procedure.** Before separately authorized work, verify account/role identity, Region, least-privilege permissions, current service/target availability, pricing, quotas, budget, expiry and cleanup owner. SQS requests, SNS publications/deliveries, EventBridge events/targets, KMS, logs, transfer and optional networking can incur charges. Credits and budget alerts are not spend caps. No live commands are supplied or required.

**Cleanup boundary:** reset only this day's quiz and discard your own scratch files; all local models are in-memory. For separately authorized live work, stop producers first, disable dedicated rules/subscriptions, drain or retain evidence as agreed, then remove only dedicated lab topics, subscriptions, queues/DLQs and event buses/rules/targets. Review archives/replays, logs, retained messages, keys and network dependencies separately for residual billing/retention. Preserve shared resources and business data; verify inventory and residual charges. This lesson executes no cleanup operation.

## Focused concepts and trade-offs

Retry transient failures such as temporary unavailability within an attempt and elapsed-time budget. Invalid schema, wrong tenant or conflicting intent need diagnosis/quarantine rather than blind infinite retries. Timeouts can mean the effect already committed, so retries must reuse the same business idempotency key. Avoid multiplying retries across producer, SDK, broker and worker layers; choose an owner and budget at each boundary.

The local policy uses maxAttempts=3 including the initial call (therefore at most two waits), base=100 and cap=1000 model units. Before retry r starting at 1, full-jitter delay is floor(random × min(cap, base × 2^(r-1))) with random in [0,1). Deterministic injected samples make tests reproducible; production jitter must not use the same seeded sequence for every worker. Backoff smooths load but is not rate limiting, a circuit breaker or a visibility renewal.

The local DLQ is an array that receives a clone, attempt count and reason on permanent failure or exhaustion. Real SQS redrive uses receive counts and a queue RedrivePolicy/maxReceiveCount; it is not this function retrying a handler three times per receive. SNS subscription delivery DLQs and EventBridge rule-target DLQs cover failed delivery, not application processing after queue acceptance. Do not combine their defaults into one policy.

Alarm on oldest message age, DLQ arrivals/backlog and processing failures; assign an owner. Diagnose payload/schema, permissions, dependency health and possible prior effects before redrive. Fix the cause, preserve evidence/retention, then canary and rate-limit replay while keeping operationId stable. Replaying a FIFO poison message later can affect business sequence; decide whether to block, compensate or reconcile. This exercise models no real time, retention, broker redrive permissions or durability.

## Required local hands-on

1. Run a transient case that succeeds on attempt 3 and a poison case that exhausts attempt 3. Hand-check delays 50 and 150 from jitter samples 0.5 and 0.75; verify no real waiting.
2. Run a permanent schema failure: it enters the local DLQ after one attempt with no wait. Change the dependency health and redrive a clone of the poison entry with the same operationId; preserve original evidence.
3. Write a runbook containing failure classification, retry owner/budgets, visibility plan, DLQ alarm/retention, diagnosis, canary limit, stop condition and reconciliation. Explain why generating a new operation ID on replay defeats deduplication.

```sh
node <<'JS'
const assert=require('node:assert/strict');
function run(message,handle) {
 const waits=[],dlq=[],samples=[0.5,0.75];
 for(let attempt=1;attempt<=3;attempt++) {
  try {handle(message,attempt);return {status:'ok',attempts:attempt,waits,dlq};}
  catch(error) {
   if(error.permanent || attempt===3) {
    dlq.push({message:structuredClone(message),attempts:attempt,reason:error.message});
    return {status:'dlq',attempts:attempt,waits,dlq};
   }
   waits.push(Math.floor(samples[attempt-1]*Math.min(1000,100*2**(attempt-1))));
  }
 }
}
const message={eventId:'evt-101',tenantId:'demo-a',operationId:'approve-101-v1'};
const transient=run(message,(_m,a)=>{if(a<3)throw Error('temporary outage')});
assert.equal(transient.status,'ok');assert.equal(transient.attempts,3);
assert.deepEqual(transient.waits,[50,150]);assert.equal(transient.dlq.length,0);
const poison=run(message,()=>{throw Error('dependency down')});
assert.equal(poison.status,'dlq');assert.deepEqual(poison.waits,[50,150]);
assert.equal(poison.dlq[0].attempts,3);assert.notEqual(poison.dlq[0].message,message);
const permanent=run(message,()=>{throw Object.assign(Error('unsupported schema'),{permanent:true})});
assert.equal(permanent.attempts,1);assert.deepEqual(permanent.waits,[]);
const replay=structuredClone(poison.dlq[0].message);
assert.equal(replay.operationId,'approve-101-v1');
assert.equal(run(replay,()=>{}).status,'ok');assert.equal(poison.dlq.length,1);
console.log('PASS retries 3, waits 50/150, exhaustion DLQ, permanent 1, stable-key redrive');
JS
```

## Learner-owned architecture exercise

Draw your own architecture on paper or in your own drawing tool. No completed diagram is supplied or generated. Acceptance checklist:

- [ ] Draw attempt/wait/visibility boundaries and a bounded route to a DLQ.
- [ ] Add alarm, operator diagnosis, evidence retention and rate-limited redrive with the same business key.
- [ ] Separate failed target delivery from failed application processing; mark FIFO ordering consequences.

## Verification and expected evidence

Expected: PASS retries 3, waits 50/150, exhaustion DLQ, permanent 1, stable-key redrive. All delay values are synthetic calculations; no scheduler, AWS retry policy or actual DLQ was exercised.

Save predictions, observed output and failure reasoning in a private synthetic worksheet. Run `node scripts/check-curriculum.mjs` for static title/path/link/storage-key checks; later unfinished days may keep the global checker red. No local result proves live delivery, durability, permissions, current pricing or production readiness.

## Definition of done

- [ ] Complete the local exercise and explain every assertion.
- [ ] Save your worksheet and your own architecture drawing.
- [ ] Explain at least one failure case and the managed-service versus simulation boundary.
- [ ] Score at least 4/5 in the [standalone quiz](day-29.html), explain corrections, reload to verify persistence and reset only this day.
- [ ] State the optional live cost/cleanup owner without creating resources.

## Key takeaways

Retries buy recovery time only when bounded, desynchronized and safe to repeat; a DLQ needs an owner and a redrive plan.

## Official references

- [SQS DLQs and redrive policies](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html)
- [SQS DLQ redrive](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-configure-dead-letter-queue-redrive.html)
- [Timeouts, retries and jitter](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/)
- [SNS delivery retries](https://docs.aws.amazon.com/sns/latest/dg/sns-message-delivery-retries.html)

Revalidate current pricing, quotas, service availability, console labels and product-specific behavior before live use.

## Next lesson

[Week 06 index](../README.md) · [Next: Day 30](../day-30/day-30-notes.md).
