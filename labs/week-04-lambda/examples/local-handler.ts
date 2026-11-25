/** Local-only synthetic HTTP API v2 subset. No SDK, network, credentials or Nest runtime.
 * Node >=22.18 can strip types; an existing tsc can type-check separately.
 * Each factory instance models an environment; it does not emulate Lambda scheduling.
 */
export interface InvoiceInput { invoiceId: string; amountsCents: number[] }
export interface LocalRequest {
  version: string;
  rawPath: string;
  requestContext: { http: { method: string } };
  body?: string | null;
  isBase64Encoded?: boolean;
}
export interface LocalResponse {
  statusCode: number;
  headers: Record<string, string>;
  body: string;
  isBase64Encoded: false;
}
export interface LocalDependencies {
  initialize?: () => Promise<void>;
  calculate?: (input: InvoiceInput) => Promise<number>;
  now?: () => number;
}

function response(statusCode: number, value: unknown): LocalResponse {
  return { statusCode, headers: { 'content-type': 'application/json' },
    body: JSON.stringify(value), isBase64Encoded: false };
}
function parseInvoice(value: unknown): InvoiceInput | null {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const input = value as Record<string, unknown>;
  if (typeof input.invoiceId !== 'string' || !/^INV-LOCAL-\d{3}$/.test(input.invoiceId)
    || !Array.isArray(input.amountsCents) || input.amountsCents.length < 1
    || input.amountsCents.length > 100) return null;
  const amounts: unknown[] = input.amountsCents;
  if (!amounts.every(n => typeof n === 'number' && Number.isSafeInteger(n) && n >= 0)) return null;
  const amountsCents = amounts as number[];
  if (!Number.isSafeInteger(amountsCents.reduce((sum, n) => sum + n, 0))) return null;
  return { invoiceId: input.invoiceId, amountsCents };
}

export function createLocalEnvironment(dependencies: LocalDependencies = {}) {
  const initialize = dependencies.initialize ?? (async () => {});
  const calculate = dependencies.calculate ?? (async (input: InvoiceInput) =>
    input.amountsCents.reduce((sum, amount) => sum + amount, 0));
  const now = dependencies.now ?? (() => performance.now());
  // Only application initialization is reused. Never cache request/tenant data here.
  let bootstrap: Promise<void> | undefined;
  async function ready() {
    if (!bootstrap) {
      bootstrap = Promise.resolve().then(initialize).catch(error => {
        bootstrap = undefined; // A rejected bootstrap must not poison subsequent attempts.
        throw error;
      });
    }
    await bootstrap;
  }
  async function handler(event: LocalRequest): Promise<LocalResponse> {
    if (event?.version !== '2.0' || event.isBase64Encoded === true)
      return response(400, { error: 'Expected plain JSON HTTP API v2 subset' });
    if (event.rawPath !== '/invoices/total') return response(404, { error: 'Not found' });
    if (event.requestContext?.http?.method !== 'POST') return response(405, { error: 'POST required' });
    if (typeof event.body !== 'string') return response(400, { error: 'JSON body required' });
    // Teaching character cap, not an AWS byte quota or HTTP ingress limit.
    if (event.body.length > 4096) return response(413, { error: 'Local body cap exceeded' });
    let parsed: unknown;
    try { parsed = JSON.parse(event.body); } catch { return response(400, { error: 'Malformed JSON' }); }
    const input = parseInvoice(parsed);
    if (!input) return response(400, { error: 'Invalid synthetic invoice' });
    try {
      await ready();
      const totalCents = await calculate(input);
      if (!Number.isSafeInteger(totalCents) || totalCents < 0) throw Error('Invalid service result');
      return response(200, { invoiceId: input.invoiceId, totalCents, currency: 'USD' });
    } catch {
      return response(500, { error: 'Local service unavailable' });
    }
  }
  async function timed(event: LocalRequest) {
    const start = now();
    const result = await handler(event);
    return { response: result, elapsedMs: now() - start };
  }
  return { handler, timed };
}

export function syntheticRequest(): LocalRequest {
  return { version: '2.0', rawPath: '/invoices/total',
    requestContext: { http: { method: 'POST' } }, isBase64Encoded: false,
    body: JSON.stringify({ invoiceId: 'INV-LOCAL-001', amountsCents: [1000, 500] }) };
}

// Plain factory-provider shape for an EXISTING Nest module. Not registered or bootstrapped here.
export const localHandlerProvider = {
  provide: 'LOCAL_INVOICE_HANDLER',
  useFactory: () => createLocalEnvironment(),
};

export async function runLocalChecks(): Promise<string> {
  const check = (ok: boolean, message: string) => { if (!ok) throw Error(message); };
  let clock = 0;
  let initializations = 0;
  const environment = createLocalEnvironment({ now: () => clock,
    initialize: async () => { initializations++; clock += 30; },
    calculate: async input => { clock += 5; return input.amountsCents.reduce((a, b) => a + b, 0); } });
  const first = await environment.timed(syntheticRequest());
  const reused = await environment.timed(syntheticRequest());
  check(first.elapsedMs === 35 && reused.elapsedMs === 5 && initializations === 1, 'Timing/reuse');
  check(first.response.statusCode === 200 && JSON.parse(first.response.body).totalCents === 1500, 'Total');
  check((await environment.handler({ ...syntheticRequest(), body: '{' })).statusCode === 400, 'Bad JSON');
  check((await environment.handler({ ...syntheticRequest(), rawPath: '/other' })).statusCode === 404, 'Route');
  check((await environment.handler({ ...syntheticRequest(), requestContext: { http: { method: 'GET' } } })).statusCode === 405, 'Method');
  let attempts = 0;
  const retry = createLocalEnvironment({ initialize: async () => { if (++attempts === 1) throw Error('Synthetic init failure'); } });
  check((await retry.handler(syntheticRequest())).statusCode === 500, 'Init failure');
  check((await retry.handler(syntheticRequest())).statusCode === 200 && attempts === 2, 'Init retry');
  return 'PASS: local request contract, bootstrap reuse/retry and synthetic timing 35/5 ms; no AWS calls';
}
