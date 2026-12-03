import test from 'node:test';
import assert from 'node:assert/strict';
import { IdempotentWorker, InMemoryInvoiceStore, type InvoiceApproved } from './idempotent-worker.ts';

const event = (patch: Partial<InvoiceApproved> = {}): InvoiceApproved => ({
  type: 'InvoiceApproved', schemaVersion: 1, tenantId: 'demo-a',
  eventId: 'evt-101', operationId: 'approve-101-v1', invoiceId: 'inv-101', totalCents: 1500, ...patch,
});

test('duplicate deliveries with different transport IDs post one invoice effect', async () => {
  const store = new InMemoryInvoiceStore();
  const worker = new IdempotentWorker('demo-a', store);
  const receipts: string[] = [];
  const ack = async (receipt: string) => { receipts.push(receipt); };
  assert.equal(await worker.handle(event(), () => ack('receipt-1')), 'processed');
  assert.equal(await worker.handle(event({eventId: 'evt-republished'}), () => ack('receipt-2')), 'duplicate');
  assert.deepEqual(store.readInvoice('demo-a', 'inv-101'), {totalCents: 1500, postings: 1});
  assert.deepEqual(receipts, ['receipt-1', 'receipt-2']);
});

test('same-key concurrent deliveries commit only one effect', async () => {
  const store = new InMemoryInvoiceStore(), worker = new IdempotentWorker('demo-a', store);
  const results = await Promise.all([1,2,3].map(() => worker.handle(event(), async () => {})));
  assert.deepEqual(results, ['processed','duplicate','duplicate']);
  assert.equal(store.readInvoice('demo-a', 'inv-101')?.postings, 1);
});

test('ack failure after commit allows redelivery without a second effect', async () => {
  const store = new InMemoryInvoiceStore(), worker = new IdempotentWorker('demo-a', store);
  await assert.rejects(worker.handle(event(), async () => {throw Error('ack unavailable');}), /ack unavailable/);
  assert.equal(await worker.handle(event(), async () => {}), 'duplicate');
  assert.equal(store.readInvoice('demo-a', 'inv-101')?.postings, 1);
});

test('failed commit is not acknowledged or marked complete and can retry', async () => {
  const store = new InMemoryInvoiceStore();
  let unavailable = true, acknowledgements = 0;
  const worker = new IdempotentWorker('demo-a', {async apply(message) {
    if (unavailable) throw Error('store unavailable');
    return store.apply(message);
  }});
  const ack = async () => { acknowledgements++; };
  await assert.rejects(worker.handle(event(), ack), /store unavailable/);
  assert.equal(acknowledgements, 0);
  assert.equal(store.readInvoice('demo-a', 'inv-101'), undefined);
  unavailable = false;
  assert.equal(await worker.handle(event(), ack), 'processed');
  assert.equal(acknowledgements, 1);
});

test('same operation with conflicting intent rejects without acknowledgement', async () => {
  const store = new InMemoryInvoiceStore(), worker = new IdempotentWorker('demo-a', store);
  await worker.handle(event(), async () => {});
  for (const patch of [{totalCents: 1700}, {invoiceId: 'inv-102'}]) {
    let acknowledged = false;
    await assert.rejects(worker.handle(event(patch), async () => {acknowledged = true;}), /idempotency conflict/);
    assert.equal(acknowledged, false);
  }
  assert.deepEqual(store.readInvoice('demo-a', 'inv-101'), {totalCents: 1500, postings: 1});
});

test('tenant and operation scopes are independent and reads cannot mutate stored effects', async () => {
  const store = new InMemoryInvoiceStore();
  await new IdempotentWorker('demo-a', store).handle(event(), async () => {});
  await new IdempotentWorker('demo-b', store).handle(event({tenantId: 'demo-b', totalCents: 900}), async () => {});
  await new IdempotentWorker('demo-a', store).handle(event({operationId: 'approve-102-v1', invoiceId: 'inv-102'}), async () => {});
  const copy = store.readInvoice('demo-a', 'inv-101')!; copy.totalCents = 1;
  assert.deepEqual(store.readInvoice('demo-a', 'inv-101'), {totalCents: 1500, postings: 1});
  assert.deepEqual(store.readInvoice('demo-b', 'inv-101'), {totalCents: 900, postings: 1});
  assert.equal(store.readInvoice('demo-a', 'inv-102')?.postings, 1);
});

test('malformed or unauthorized messages never reach the store or acknowledgement', async () => {
  let commits = 0, acknowledgements = 0;
  const worker = new IdempotentWorker('demo-a', {async apply() {commits++; return 'processed';}});
  const invalid: unknown[] = [null, [], {}, event({tenantId:'demo-b'}), event({operationId:''}),
    event({eventId:' '}), event({invoiceId:' inv-1'}), event({totalCents:0}), event({totalCents:NaN}),
    event({totalCents:1.5}), event({totalCents:Number.MAX_SAFE_INTEGER+1}),
    {...event(), schemaVersion:2}, {...event(), type:'PaymentCaptured'}];
  for (const message of invalid) await assert.rejects(worker.handle(message, async () => {acknowledgements++;}));
  assert.equal(commits, 0); assert.equal(acknowledgements, 0);
});

test('process restart loses the local ledger: this is not durable idempotency', async () => {
  const first = new IdempotentWorker('demo-a', new InMemoryInvoiceStore());
  const restarted = new IdempotentWorker('demo-a', new InMemoryInvoiceStore());
  assert.equal(await first.handle(event(), async () => {}), 'processed');
  assert.equal(await restarted.handle(event(), async () => {}), 'processed');
});
