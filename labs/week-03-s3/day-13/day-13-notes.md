# NestJS Backend: Secure File Upload via Presigned URLs

> **AWS Training · Week 03 / Day 13** · 60 minutes · S3 storage and integration
> [Week overview](../README.md) · [Previous: Day 12](../day-12/day-12-notes.md) · [Interactive exercise](day-13.html)

## Learning outcomes

- [ ] Authorize a server-generated tenant-scoped upload intent.
- [ ] Explain expiry, replay and post-upload verification boundaries.
- [ ] Inject a local storage port using an existing NestJS provider pattern.

## 60-minute learning plan

| Time | Activity | Evidence |
|---|---|---|
| 00–15 | Concepts | Explain the three outcomes |
| 15–35 | Local hands-on | Synthetic worksheet or seam results |
| 35–45 | Learner drawing | Your acceptance checklist |
| 45–55 | Verification | Expected versus observed evidence |
| 55–60 | Quiz | At least 4/5 with explanations |

## Safety and cost boundary

**Required path: local-only, synthetic, zero cloud spend.** Use a local editor, paper and a browser. Node.js >=22.18 is needed only to run the dependency-free TypeScript seam; Python 3 can parse the JSON. No dependency installation, AWS credentials, account, login, SDK calls or live resources are required. `ap-southeast-1` is a design reference only. Never enter secrets, real account IDs or customer invoices. This week supplies no architecture diagrams: draw your own.

**Optional live S3/KMS/CRR work is potentially billable and outside this procedure.** S3 storage, requests, retrieval, transitions, minimum billable size/duration, noncurrent versions, incomplete multipart parts and transfer can cost money. KMS customer-managed keys and requests have separate charges. CRR adds destination storage, replication requests, inter-Region transfer and possibly KMS, metrics/RTC or batch-job charges. Credits and budget alerts do not guarantee zero spend. Before any separately approved live variant, verify identity/account/role, source and destination Regions, least-privilege S3/KMS permissions, current pricing/quotas, budget and cleanup owner.

**Cleanup boundary:** required work needs only this day's quiz reset and disposable local scratch-file deletion. For separately approved live work, stop writers/replication first; reconcile in-flight uploads and abort incomplete sessions; inventory and remove only approved object versions, delete markers and replicas in both buckets, subject to retention/Object Lock. Lifecycle expiry of a current object may leave a delete marker and billable versions. Disabling replication does not delete replicas. Remove dedicated rules/roles/metrics/buckets only after ownership checks. Retain KMS keys needed to decrypt retained source/replica data; schedule deletion only after approved dependency review and waiting-period review. Recheck residual storage, requests and key charges. Never run blanket cleanup against shared data.

## Focused concepts and trade-offs

A presigned URL delegates the signing principal's scoped permissions for a specific operation/key. Treat it as a bearer secret: do not log or persist it in quiz progress. It can be reused until it expires (or signing credentials/policy cease allowing it); expiry is not a single-use guarantee. Reusing a key may overwrite/create a new version, so allocate an opaque unique server ID and keep the upload pending until verified. Browser CORS is an origin constraint, not tenant authorization.

`UploadService` accepts a trusted context from an authenticated server boundary, validates the invoice ID/type/declared size, constructs the key, then calls `StoragePort.presign`. The local adapter returns `upload.invalid`: it does not produce a usable signature or contact AWS. Its 60-second lifetime is a contract value, not a real clock-enforced token. The local ID allocator resets at restart; production must inject a collision-resistant allocator and server-side tenant/invoice ownership checks.

A real adapter would encapsulate AWS SDK presigning and immutable configured bucket/key/Region choices, signed content/encryption/checksum headers and credential lifetime. Never accept a bucket, key ARN or tenant from a caller as authoritative. Declared size and Content-Type are not evidence of body size or MIME contents. Verify actual size, checksum, encryption/key metadata and malware state after upload before promoting the invoice; for enforced direct-upload length ranges consider a presigned POST policy. The local single-PUT cap is a teaching limit, not S3's maximum.

## Required local hands-on

Shared artifacts: [S3 policy/lifecycle review bundle](../examples/s3-policy-and-lifecycle.json) and [local upload seam](../examples/upload-contract.ts). Use synthetic invoices only.

Read [upload-contract.ts](../examples/upload-contract.ts). Run the local check below; do not install NestJS or an AWS SDK.

1. Use trusted `{tenant: "tenant-demo", canUpload: true}` with invoice `inv-001`, PDF and 12 declared bytes. With allocator `object-001`, expect `invoices/tenant-demo/inv-001/object-001.pdf` and the reserved hostname `upload.invalid`.
2. Reject a false upload permission, tenant `../other`, invoice `../escape`, HTML content type, zero/NaN bytes and a declared length above the 5 MiB training cap. Confirm these never reach the storage port.
3. Read `localProviders`: a `useValue` binds `STORAGE_PORT`; `useFactory` injects that token into the plain service. In an already installed Nest app, add these providers to its module and export `UploadService`. The plain factory requires no decorators or Nest import in this artifact.
4. Write the conceptual controller contract: authenticated context plus validated body → service intent; authorization errors map to the existing app's error conventions. The sample does not provide a running controller, HTTP auth, CORS or a Nest runtime test.
5. Describe replay, stale credentials, changed headers and failed verification. Completion must look up a server-owned pending record, not trust a browser's claim that upload succeeded.

## Learner-owned architecture practice

Draw this yourself on paper or in your own drawing tool; no diagram is generated for you.

- [ ] Draw authenticated client, controller, UploadService and injected StoragePort yourself.
- [ ] Mark the direct browser-to-private-S3 data path as a future adapter design.
- [ ] Label trusted tenant context, server-generated key and expiring bearer URL.
- [ ] Add pending/quarantine/verified states and a failed-verification branch.

## Verification and expected evidence

The local smoke command returns PASS for intent, authorization, streaming and abort. Independently exercise the rejected inputs. A factory-shaped object and TypeScript check are not proof of Nest container wiring, SigV4, CORS, encryption or upload success.

From repository root, run the applicable local checks (Python 3 and Node.js >=22.18; no packages to install):

```sh
python3 -m json.tool labs/week-03-s3/examples/s3-policy-and-lifecycle.json
node --experimental-strip-types --input-type=module -e 'import("./labs/week-03-s3/examples/upload-contract.ts").then(m=>m.runLocalChecks()).then(console.log)'
node scripts/check-curriculum.mjs
```

Expected: JSON parses; the seam prints `PASS: local intent, authorization, two-part streaming and abort; no AWS calls`. JSON parsing checks syntax, not policy authorization; native Node execution strips TypeScript types rather than type-checking them. If TypeScript is already available, additionally run `tsc --noEmit --strict --target ES2022 --module nodenext labs/week-03-s3/examples/upload-contract.ts`. Do not install dependencies for this lesson. The curriculum checker can still report missing later weeks during staged implementation, including the planned Day 16 target.

Open [day-13.html](day-13.html), submit incomplete answers, then answer all five and read the explanations. Reload to inspect saved answers/checklist/score; reset only this day. Storage key: `aws-training-week03-day13`. If local-file storage is blocked or corrupt, the page reports an in-memory fallback. Save your reasoning in a private worksheet if persistence is unavailable.

## Definition of done

- [ ] Complete the local decisions with reasons and expected evidence.
- [ ] Draw your own architecture using the acceptance list.
- [ ] Score at least 4/5 and explain corrections.
- [ ] Explain S3/KMS/CRR cost and cleanup boundaries without performing live actions.
- [ ] Distinguish local/static evidence from unverified AWS behavior and Nest runtime wiring.

## Key takeaways

Authorize before delegation; verify uploaded bytes before treating an invoice as accepted.

## Official references

- [Presigned URL boundaries](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html)
- [NestJS custom providers](https://docs.nestjs.com/fundamentals/custom-providers)
- [SSE-KMS encryption and permissions](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html)
- [Object Ownership](https://docs.aws.amazon.com/AmazonS3/latest/userguide/about-object-ownership.html)

Revalidate current prices, quotas, lifecycle behavior, key permissions, Region availability and console labels before separately approved live use. These references do not authorize deployment.

## Next lesson

[Next: Day 14 — S3 Multipart Uploads & Large File Streaming](../day-14/day-14-notes.md) · [Week overview](../README.md)
