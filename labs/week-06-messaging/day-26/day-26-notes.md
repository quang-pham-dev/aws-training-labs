# Decoupling with SQS: Standard vs. FIFO Queues

Week 06 · Day 26 · 60 minutes · Quiz target 4/5

## Learning outcomes

- Explain Standard queue duplicates and best-effort ordering versus FIFO message groups.
- Trace receive, visibility expiry, redelivery and deletion with a current receipt.
- Choose a group key without confusing transport deduplication with business idempotency.

## 60-minute learning plan

00–15 concepts; 15–35 local hands-on; 35–45 learner drawing; 45–55 verification and failure reasoning; 55–60 quiz and corrections.

## Safety, cost and cleanup

**Required path: local-only, synthetic, zero cloud spend.** Use an editor, browser and Node.js >=22.18 for native TypeScript execution (Node >=18 suffices for Days 26–29). No dependency installation, AWS account, credentials, SDK, database server or cloud resources are required. Run commands from repository root. `ap-southeast-1` is a design reference only. Keep fixtures and worksheets synthetic. Architecture drawings are learner-owned.

**Optional live SQS/SNS/EventBridge work is potentially billable and outside this procedure.** Before separately authorized work, verify account/role identity, Region, least-privilege permissions, current service/target availability, pricing, quotas, budget, expiry and cleanup owner. SQS requests, SNS publications/deliveries, EventBridge events/targets, KMS, logs, transfer and optional networking can incur charges. Credits and budget alerts are not spend caps. No live commands are supplied or required.

**Cleanup boundary:** reset only this day's quiz and discard your own scratch files; all local models are in-memory. For separately authorized live work, stop producers first, disable dedicated rules/subscriptions, drain or retain evidence as agreed, then remove only dedicated lab topics, subscriptions, queues/DLQs and event buses/rules/targets. Review archives/replays, logs, retained messages, keys and network dependencies separately for residual billing/retention. Preserve shared resources and business data; verify inventory and residual charges. This lesson executes no cleanup operation.

## Focused concepts and trade-offs

SQS buffers work so a producer and consumer can fail or scale independently. Standard queues provide at-least-once delivery and best-effort ordering: duplicates and out-of-order arrivals are application concerns. Receiving is not completing a task; delete only after the business effect commits. Long polling reduces empty receives; processing concurrency and queue age matter more than queue depth alone.

A receive temporarily hides a message. Visibility timeout is a processing lease, not a distributed lock or an exactly-once guarantee. A slow worker can overlap a redelivery; renew visibility within service limits when appropriate. Each receive has a receipt handle: use the current handle to delete. A timeout or failed delete after commit requires safe duplicate handling.

FIFO preserves ordering within a MessageGroupId; independent groups can progress concurrently. A batch may contain several messages of the same group, so the consumer must preserve sequence when processing that batch. Producer deduplication IDs suppress repeated sends within the five-minute deduplication interval; they do not atomically commit your database or prevent a failed consumer from receiving work again. Avoid claiming exactly-once business effects. Choose a group such as tenant+invoice when invoice-local sequence is needed; one global group can serialize the workload.

The fixture below is a deterministic, single-process queue sketch with one outstanding message per group in its separate FIFO sketch. It does not model SQS redundancy, duplicate delivery during a lease, batch receives, retention, network errors, quotas or FIFO send deduplication. Its stale-receipt rejection is a deliberately strict local contract, not a promise about every SQS DeleteMessage response.

## Required local hands-on

1. Predict receives at clock 0, 9 and 10 with a 10-unit lease. Run the model and save receipt changes; reject the old receipt and delete with the new one.
2. Trace the FIFO group sketch: inv-101 revision 2 waits behind revision 1 while inv-202 progresses. Explain why processing a same-group batch in parallel can violate business ordering.
3. In a worksheet, pick Standard or FIFO for invoice rendering and ordered invoice revisions. Record visibility/renewal, concurrency and idempotency decisions; no real duration or service throughput is measured.

```sh
node <<'JS'
const assert = require('node:assert/strict');
let clock=0, serial=0;
const queue=[{id:'evt-101', invoiceId:'inv-101', hiddenUntil:0, receipt:null}];
function receive() {
  const m=queue.find(m=>m.hiddenUntil<=clock);
  if (!m) return null;
  m.hiddenUntil=clock+10; m.receipt='r-'+(++serial);
  return {...m};
}
function remove(receipt) {
  const i=queue.findIndex(m=>m.receipt===receipt);
  if(i<0) throw Error('stale receipt');
  queue.splice(i,1);
}
const first=receive(); clock=9; assert.equal(receive(),null);
clock=10; const second=receive();
assert.equal(second.id,first.id); assert.notEqual(second.receipt,first.receipt);
assert.throws(()=>remove(first.receipt),/stale receipt/);
remove(second.receipt); assert.equal(queue.length,0);
const fifo=[{id:'a1',group:'inv-101'},{id:'a2',group:'inv-101'},{id:'b1',group:'inv-202'}];
const busy=new Set();
function take() {const i=fifo.findIndex(m=>!busy.has(m.group)); if(i<0)return null;
 const [m]=fifo.splice(i,1); busy.add(m.group);return m;}
const a=take(), b=take();
assert.equal(a.id,'a1'); assert.equal(b.id,'b1'); assert.equal(take(),null);
busy.delete(a.group);assert.equal(take().id,'a2');
console.log('PASS visibility 0/9/10, changed receipt, stale delete rejected; FIFO a1,b1,a2');
JS
```

## Learner-owned architecture exercise

Draw your own architecture on paper or in your own drawing tool. No completed diagram is supplied or generated. Acceptance checklist:

- [ ] Draw your producer, queue, two consumers and invoice store; mark receive, commit and delete.
- [ ] Mark visibility expiry and a possible overlapping duplicate; place business deduplication at the store.
- [ ] Add two FIFO groups with per-group sequence and independent progress.

## Verification and expected evidence

Expected: PASS visibility 0/9/10, changed receipt, stale delete rejected; FIFO a1,b1,a2. The model makes no AWS call and verifies neither lease exclusivity nor managed-service ordering.

Save predictions, observed output and failure reasoning in a private synthetic worksheet. Run `node scripts/check-curriculum.mjs` for static title/path/link/storage-key checks; later unfinished days may keep the global checker red. No local result proves live delivery, durability, permissions, current pricing or production readiness.

## Definition of done

- [ ] Complete the local exercise and explain every assertion.
- [ ] Save your worksheet and your own architecture drawing.
- [ ] Explain at least one failure case and the managed-service versus simulation boundary.
- [ ] Score at least 4/5 in the [standalone quiz](day-26.html), explain corrections, reload to verify persistence and reset only this day.
- [ ] State the optional live cost/cleanup owner without creating resources.

## Key takeaways

A queue delivery is permission to attempt work; a successful business commit and safe acknowledgement determine completion.

## Official references

- [SQS Standard queues](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues.html)
- [SQS visibility timeout](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html)
- [FIFO delivery logic](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues-understanding-logic.html)
- [FIFO exactly-once processing scope](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues-exactly-once-processing.html)

Revalidate current pricing, quotas, service availability, console labels and product-specific behavior before live use.

## Next lesson

[Week 06 index](../README.md) · [Next: Day 27](../day-27/day-27-notes.md).
