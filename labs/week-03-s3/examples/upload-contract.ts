/** Local teaching seam. No AWS SDK, credentials, HTTP server or network calls.
 * Node >=22.18: node --experimental-strip-types --input-type=module -e
 *   'import("./labs/week-03-s3/examples/upload-contract.ts").then(m=>m.runLocalChecks()).then(console.log)'
 * AWS adapter implementation and Nest runtime are intentionally not supplied.
 */
export type Context = { tenant: string; canUpload: boolean };
export type UploadInput = { invoiceId: string; contentType: string; bytes: number };
export type Intent = { key: string; url: string; expiresInSeconds: number; headers: Record<string, string> };
export type Part = { number: number; etag: string };
export interface StoragePort {
  presign(key: string, bytes: number, expiresInSeconds: number): Promise<Intent>;
  create(key: string): Promise<string>;
  part(id: string, number: number, bytes: Uint8Array): Promise<Part>;
  complete(id: string, parts: Part[]): Promise<void>;
  abort(id: string): Promise<void>;
}
const MiB = 1024 * 1024;
const safeId = (value: string) => typeof value === 'string' && /^[a-z0-9-]{1,64}$/.test(value);

/** Authenticated context and unique IDs must come from the server, never a request body. */
export class UploadService {
  private readonly storage: StoragePort;
  private readonly newId: () => string;
  constructor(storage: StoragePort, newId: () => string) {
    this.storage = storage;
    this.newId = newId;
  }
  private key(context: Context, input: UploadInput, limit: number): string {
    if (!context.canUpload || !safeId(context.tenant)) throw new Error('unauthorized tenant');
    if (!safeId(input.invoiceId)) throw new Error('invalid invoice ID');
    if (input.contentType !== 'application/pdf') throw new Error('PDF required');
    if (!Number.isSafeInteger(input.bytes) || input.bytes < 1 || input.bytes > limit) throw new Error('invalid length');
    const id = this.newId();
    if (!safeId(id)) throw new Error('invalid server object ID');
    return `invoices/${context.tenant}/${input.invoiceId}/${id}.pdf`;
  }
  async presign(context: Context, input: UploadInput): Promise<Intent> {
    return this.storage.presign(this.key(context, input, 5 * MiB), input.bytes, 60);
  }
  /** Input is already assembled into <=5 MiB parts, NOT arbitrary socket chunks.
   * Every non-final part must be exactly 5 MiB in this training model.
   * Sequential awaits apply backpressure; at most two input parts are held here.
   * The producer must itself be bounded; this cannot unbuffer an eager producer.
   */
  async multipart(context: Context, input: UploadInput, stream: AsyncIterable<Uint8Array>): Promise<{key: string; bytes: number}> {
    const key = this.key(context, input, 20 * MiB); // training cap, not an S3 quota
    const id = await this.storage.create(key);
    let pending: Uint8Array | undefined;
    let total = 0;
    const parts: Part[] = [];
    try {
      for await (const chunk of stream) {
        if (!(chunk instanceof Uint8Array) || chunk.byteLength < 1 || chunk.byteLength > 5 * MiB) throw new Error('part size out of bounds');
        total += chunk.byteLength;
        if (total > input.bytes) throw new Error('declared length exceeded');
        if (pending) {
          if (pending.byteLength !== 5 * MiB) throw new Error('non-final part must be 5 MiB');
          parts.push(await this.storage.part(id, parts.length + 1, pending));
        }
        pending = chunk;
      }
      if (!pending) throw new Error('empty stream');
      if (total !== input.bytes) throw new Error('declared length mismatch');
      parts.push(await this.storage.part(id, parts.length + 1, pending));
      await this.storage.complete(id, parts);
      return {key, bytes: total};
    } catch (error) {
      // Best effort: if Complete timed out, real storage may already have committed.
      // A production adapter must reconcile object/version/checksum before retrying.
      try { await this.storage.abort(id); }
      catch (cleanupError) { throw new AggregateError([error, cleanupError], 'upload failed; abort also failed; reconcile upload ID'); }
      throw error;
    }
  }
}

/** Synthetic operation recorder: no object storage, signing, crypto or IAM simulation. */
export class LocalStorageAdapter implements StoragePort {
  readonly events: string[] = [];
  private sequence = 0;
  async presign(key: string, _bytes: number, expiresInSeconds: number): Promise<Intent> {
    this.events.push('presign');
    return {key, url: `https://upload.invalid/${key}`, expiresInSeconds, headers: {'Content-Type':'application/pdf'}};
  }
  async create(_key: string): Promise<string> { this.events.push('create'); return `local-${++this.sequence}`; }
  async part(_id: string, number: number, _bytes: Uint8Array): Promise<Part> {
    this.events.push(`part:${number}`);
    return {number, etag: `synthetic-part-${number}`};
  }
  async complete(_id: string, _parts: Part[]): Promise<void> { this.events.push('complete'); }
  async abort(_id: string): Promise<void> { this.events.push('abort'); }
}

export const STORAGE_PORT = Symbol('STORAGE_PORT');
let localObjectSequence = 0;
/** Add to an EXISTING Nest module's providers; exports: [UploadService].
 * A factory avoids decorator metadata and imports. Replace only STORAGE_PORT
 * with an approved AWS adapter and replace the local ID allocator for real use.
 * Restarting the local demo resets IDs: these are not production-unique IDs.
 */
export const localProviders = [
  {provide: STORAGE_PORT, useValue: new LocalStorageAdapter()},
  {provide: UploadService, useFactory: (storage: StoragePort) => new UploadService(storage, () => `demo-${++localObjectSequence}`), inject: [STORAGE_PORT]},
];

/** Repeatable local smoke exercise. Error-path tests can inject a failing port. */
export async function runLocalChecks(): Promise<string> {
  const storage = new LocalStorageAdapter();
  const service = new UploadService(storage, () => 'object-demo');
  const context = {tenant:'tenant-demo', canUpload:true};
  const input = {invoiceId:'inv-001', contentType:'application/pdf', bytes:12};
  const intent = await service.presign(context, input);
  if (new URL(intent.url).hostname !== 'upload.invalid') throw new Error('local URL contract failed');
  let rejected = false;
  try { await service.presign({...context, canUpload:false}, input); } catch { rejected = true; }
  if (!rejected) throw new Error('authorization contract failed');
  async function* source() { yield new Uint8Array(5 * MiB); yield new Uint8Array(7); }
  const result = await service.multipart(context, {...input, bytes:5 * MiB + 7}, source());
  if (result.bytes !== 5 * MiB + 7 || storage.events.slice(-4).join(',') !== 'create,part:1,part:2,complete') throw new Error('multipart contract failed');
  async function* cancelled() { throw new Error('synthetic cancellation'); yield new Uint8Array(1); }
  try { await service.multipart(context, input, cancelled()); } catch { /* assert cleanup below */ }
  if (storage.events.at(-1) !== 'abort') throw new Error('abort contract failed');
  return 'PASS: local intent, authorization, two-part streaming and abort; no AWS calls';
}
