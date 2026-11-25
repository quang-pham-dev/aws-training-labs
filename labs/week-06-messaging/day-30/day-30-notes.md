# NestJS Background Worker with Idempotent Message Processing

Week 06 · Day 30 · 60 minutes · Quiz target 4/5

## Learning outcomes

- Run an injectable NestJS-style worker seam without NestJS, AWS or packages.
- Verify atomic intent/effect/key handling, acknowledgement order and duplicate/conflict behavior.
- Explain restart, multi-replica and external-side-effect gaps before choosing production adapters.

## 60-minute learning plan

00–15 concepts; 15–35 local hands-on; 35–45 learner drawing; 45–55 verification and failure reasoning; 55–60 quiz and corrections.

## Safety, cost and cleanup

**Required path: local-only, synthetic, zero cloud spend.** Use an editor, browser and Node.js >=22.18 for native TypeScript execution (Node >=18 suffices for Days 26–29). No dependency installation, AWS account, credentials, SDK, database server or cloud resources are required. Run commands from repository root. `ap-southeast-1` is a design reference only. Keep fixtures and worksheets synthetic. Architecture drawings are learner-owned.

**Optional live SQS/SNS/EventBridge work is potentially billable and outside this procedure.** Before separately authorized work, verify account/role identity, Region, least-privilege permissions, current service/target availability, pricing, quotas, budget, expiry and cleanup owner. SQS requests, SNS publications/deliveries, EventBridge events/targets, KMS, logs, transfer and optional networking can incur charges. Credits and budget alerts are not spend caps. No live commands are supplied or required.

**Cleanup boundary:** reset only this day's quiz and discard your own scratch files; all local models are in-memory. For separately authorized live work, stop producers first, disable dedicated rules/subscriptions, drain or retain evidence as agreed, then remove only dedicated lab topics, subscriptions, queues/DLQs and event buses/rules/targets. Review archives/replays, logs, retained messages, keys and network dependencies separately for residual billing/retention. Preserve shared resources and business data; verify inventory and residual charges. This lesson executes no cleanup operation.

## Focused concepts and trade-offs

The local worker accepts an unknown application payload, validates the InvoiceApproved v1 contract and trusted tenant, then calls an injected AtomicInvoiceStore. Only after that commit or confirmed duplicate does it acknowledge the current delivery through a callback. Errors propagate, including failed acknowledgement. A transport adapter would own receive receipts, parsing raw/enveloped SNS data, bounded polling/concurrency, visibility renewal, retries/DLQ, graceful shutdown and observability; none are hidden in this seam.

Idempotency identity is consumer purpose + tenantId + operationId. eventId is a transport/correlation identifier; republishing or redrive can change it while retaining the business operation ID. The store remembers a fingerprint of invoice/type/version/amount so reusing an operation for different intent rejects rather than silently dropping a changed invoice. Callers must issue stable unique operation IDs per real business operation, not per attempt; idempotency does not replace approval/version or authorization rules.

InMemoryInvoiceStore updates both invoice posting and completed key synchronously within one event-loop turn. Concurrent same-key calls sharing that store therefore apply once locally. It has no await gap, durable write, cross-process lock, retention policy or memory bound. Restart or separate replicas lose/share no ledger; a brand-new operation ID can post again. It is a posting illustration, not a complete invoice state machine. A real database adapter needs a unique consumer/tenant/operation constraint and an atomic transaction for effect, fingerprint and completed key, plus an explicit retention window that covers retries/redrive.

The dangerous production gap is a crash after an external side effect but before recording completion. A Map, a distributed lock or writing a completed key first does not fix it. Use a transactional outbox for downstream work, downstream idempotency tokens and reconciliation for ambiguous outcomes; test failure windows with the actual database/provider. Never claim global exactly-once processing from these tests.

This is NestJS-style constructor injection, not a running Nest application: a real module can provide the store token and construct the worker through a provider factory. Add framework lifecycle/polling adapters separately and verify them in an authorized environment. Required execution uses native Node type stripping, which does not type-check; an existing TypeScript compiler provides the separate check.

## Required local hands-on

1. Read the worker and tests linked below. Run all tests and trace first processing, changed-transport duplicate and concurrent duplicates; only one local invoice posting should exist.
2. Run the synthetic producer below. Its first acknowledgement fails after commit; a retry with a fresh transport event ID returns duplicate and acknowledges without another posting.
3. Read conflict, wrong-tenant, malformed, store-failure and restart cases. Write a crash-window table (before commit, during transaction, after commit/before delete, after external call) and name recovery ownership for each.
4. In your worksheet map constructor arguments to NestJS provider factory/store token, and plan SQL transaction/outbox/retention, visibility, DLQ, shutdown and bounded concurrency adapters without deploying them.

Worker: [implementation](../local-worker/idempotent-worker.ts) · [tests](../local-worker/idempotent-worker.test.ts). These are dependency-free TypeScript files; Node >=22.18 strips erasable types. Run from repository root:

```sh
node --test labs/week-06-messaging/local-worker/idempotent-worker.test.ts
```

With an existing `tsc` compiler, independently type-check the worker (no installation required by the lab):

```sh
tsc --noEmit --strict --target ES2022 --module nodenext labs/week-06-messaging/local-worker/idempotent-worker.ts
```

Test-file type-checking additionally needs existing Node type declarations and `--allowImportingTsExtensions`. If a compiler is unavailable, record that limit; execution alone is not TypeScript verification.


```sh
node --input-type=module <<'JS'
import assert from 'node:assert/strict';
import {IdempotentWorker,InMemoryInvoiceStore} from './labs/week-06-messaging/local-worker/idempotent-worker.ts';
const store=new InMemoryInvoiceStore(), worker=new IdempotentWorker('demo-a',store);
const message={type:'InvoiceApproved',schemaVersion:1,tenantId:'demo-a',eventId:'evt-101',
 operationId:'approve-101-v1',invoiceId:'inv-101',totalCents:1500};
await assert.rejects(worker.handle(message,async()=>{throw Error('ack lost')}),/ack lost/);
let acknowledgements=0;
const result=await worker.handle({...message,eventId:'evt-retry'},async()=>{acknowledgements++});
assert.equal(result,'duplicate');assert.equal(acknowledgements,1);
assert.deepEqual(store.readInvoice('demo-a','inv-101'),{totalCents:1500,postings:1});
console.log('PASS local worker: committed once, ack retry duplicate, postings 1');
JS
```

## Learner-owned architecture exercise

Draw your own architecture on paper or in your own drawing tool. No completed diagram is supplied or generated. Acceptance checklist:

- [ ] Draw your NestJS module/provider factory, transport adapter, worker and atomic store boundary.
- [ ] Mark validated tenant/contract, stable business key and commit-before-ack order; draw both crash windows yourself.
- [ ] Add production transaction/outbox, downstream idempotency/reconciliation and DLQ recovery; label all local-only parts.

## Verification and expected evidence

Expected: PASS local worker: committed once, ack retry duplicate, postings 1; worker test suite: 8 pass, 0 fail. Tests include restart losing the ledger. These are local seam assertions, not NestJS lifecycle, SQL transaction, SQS or durable/distributed correctness evidence.

Save predictions, observed output and failure reasoning in a private synthetic worksheet. Run `node scripts/check-curriculum.mjs` for static title/path/link/storage-key checks; later unfinished days may keep the global checker red. No local result proves live delivery, durability, permissions, current pricing or production readiness.

## Definition of done

- [ ] Complete the local exercise and explain every assertion.
- [ ] Save your worksheet and your own architecture drawing.
- [ ] Explain at least one failure case and the managed-service versus simulation boundary.
- [ ] Score at least 4/5 in the [standalone quiz](day-30.html), explain corrections, reload to verify persistence and reset only this day.
- [ ] State the optional live cost/cleanup owner without creating resources.

## Key takeaways

Business idempotency requires stable intent and an atomic effect/key boundary; local Maps teach the contract but do not supply production durability.

## Official references

- [Safe retries and idempotent APIs](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/)
- [Transactional outbox pattern](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html)
- [SQS processing best practices](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/best-practices-message-processing.html)
- [NestJS custom providers](https://docs.nestjs.com/fundamentals/custom-providers)

Revalidate current pricing, quotas, service availability, console labels and product-specific behavior before live use.

## Next lesson

[Week 06 index](../README.md) · [Next: Day 31](../../week-07-observability/day-31/day-31-notes.md).
