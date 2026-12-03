/** Synthetic, process-local teaching seam, not SQS or a NestJS application.
 * Run with Node >=22.18 (native type stripping); type-check separately with tsc.
 * No decorators, SDK, credentials, polling, network or persistent storage.
 */
export type InvoiceApproved = {
  type: 'InvoiceApproved';
  schemaVersion: 1;
  tenantId: string;
  eventId: string; // transport/correlation ID, deliberately NOT the idempotency key
  operationId: string; // stable business operation ID, reused on retries/redrive
  invoiceId: string;
  totalCents: number;
};
export type Outcome = 'processed' | 'duplicate';

/** Adapter MUST atomically store intent, business effect and completed key.
 * An external payment/email cannot be made atomic by this interface alone:
 * use a transactional outbox and downstream idempotency/reconciliation.
 */
export interface AtomicInvoiceStore {
  apply(message: InvoiceApproved): Promise<Outcome>;
}

function identifier(value: unknown): value is string {
  return typeof value === 'string' && value.length > 0 && value.length <= 128 && value.trim() === value;
}
function parseMessage(raw: unknown, trustedTenant: string): InvoiceApproved {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) throw Error('invalid message');
  const m = raw as Record<string, unknown>;
  if (m.type !== 'InvoiceApproved' || m.schemaVersion !== 1 ||
      !identifier(m.tenantId) || !identifier(m.eventId) || !identifier(m.operationId) ||
      !identifier(m.invoiceId) || typeof m.totalCents !== 'number' ||
      !Number.isSafeInteger(m.totalCents) || m.totalCents <= 0) throw Error('invalid message');
  if (m.tenantId !== trustedTenant) throw Error('tenant mismatch');
  // Copy validated fields before any await; later caller mutations cannot change intent.
  return {type: 'InvoiceApproved', schemaVersion: 1, tenantId: m.tenantId,
    eventId: m.eventId, operationId: m.operationId, invoiceId: m.invoiceId, totalCents: m.totalCents};
}

/** A single event-loop turn is the local atomic boundary. No await inside apply.
 * Maps are unbounded teaching state: restart loses them, replicas do not share them.
 * This models a posting effect, not a full approval/version/state machine.
 */
export class InMemoryInvoiceStore implements AtomicInvoiceStore {
  private completed = new Map<string, string>();
  private invoices = new Map<string, {totalCents: number; postings: number}>();

  async apply(message: InvoiceApproved): Promise<Outcome> {
    const key = JSON.stringify(['invoice-posting:v1', message.tenantId, message.operationId]);
    const intent = JSON.stringify([message.type, message.schemaVersion, message.invoiceId, message.totalCents]);
    const previous = this.completed.get(key);
    if (previous !== undefined) {
      if (previous !== intent) throw Error('idempotency conflict');
      return 'duplicate';
    }
    const invoiceKey = JSON.stringify([message.tenantId, message.invoiceId]);
    const postings = this.invoices.get(invoiceKey)?.postings ?? 0;
    this.invoices.set(invoiceKey, {totalCents: message.totalCents, postings: postings + 1});
    this.completed.set(key, intent);
    return 'processed';
  }

  readInvoice(tenant: string, invoice: string): {totalCents: number; postings: number} | undefined {
    const value = this.invoices.get(JSON.stringify([tenant, invoice]));
    return value && {...value};
  }
}

/** NestJS-style constructor injection: register this seam via a provider factory
 * in a real app. The trusted tenant comes from authenticated subscription/config,
 * never directly from an untrusted payload. A transport adapter owns receipts,
 * visibility renewal, retry/DLQ policy, graceful shutdown and bounded concurrency.
 */
export class IdempotentWorker {
  private tenant: string;
  private store: AtomicInvoiceStore;
  constructor(trustedTenant: string, store: AtomicInvoiceStore) {
    if (!identifier(trustedTenant)) throw Error('invalid trusted tenant');
    this.tenant = trustedTenant;
    this.store = store;
  }

  async handle(raw: unknown, acknowledge: () => Promise<void>): Promise<Outcome> {
    const message = parseMessage(raw, this.tenant);
    const outcome = await this.store.apply(message);
    // Only after commit (including duplicate confirmation). Failure must propagate.
    await acknowledge();
    return outcome;
  }
}
