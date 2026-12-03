# S3 Multipart Uploads & Large File Streaming

> **AWS Training · Week 03 / Day 14** · 60 minutes · S3 storage and integration
> [Week overview](../README.md) · [Previous: Day 13](../day-13/day-13-notes.md) · [Interactive exercise](day-14.html)

## Learning outcomes

- [ ] Distinguish multipart session state from completed objects.
- [ ] Apply backpressure with bounded parts and inspect failure cleanup.
- [ ] Design reconciliation for interrupted or ambiguous completion.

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

Multipart upload creates an upload ID, sends numbered parts, then completes with the part-number/ETag list. A failed part can be retried independently with the same number; ETag is not a universal whole-object MD5. Persist/reconcile the upload ID and confirmed part metadata for a real resumable workflow. Incomplete uploaded parts remain billable until completed or aborted; an abort-incomplete lifecycle rule is a safety net, not immediate cancellation.

The local seam deliberately processes at most 20 MiB and uses sequential awaits. Its source yields already assembled parts up to 5 MiB, with every non-final part exactly 5 MiB. Arbitrary socket chunks must first go through a bounded assembler; never collect the entire invoice into one Buffer. Holding a pending part and requesting the next gives at most two input-part buffers inside this service; an eager producer or SDK can add buffering. This small training cap is not an AWS object/part quota.

On iteration, validation, part or completion failure, the seam attempts abort. A real completion timeout is ambiguous: S3 may have committed even if the response was lost. Reconcile expected key/version/size/checksum with persisted session state before retries or user success. Abort after an uncertain completion does not delete an already completed object. If abort also fails, the seam preserves both errors in AggregateError so operators can reconcile and retry cleanup. It does not implement durable resume, SDK retries or live checksums.

## Required local hands-on

Shared artifacts: [S3 policy/lifecycle review bundle](../examples/s3-policy-and-lifecycle.json) and [local upload seam](../examples/upload-contract.ts). Use synthetic invoices only.

Read `multipart` in the seam and the JSON's `abort-incomplete-invoices` lifecycle rule.

1. Generate one 5 MiB Uint8Array and a final 7-byte array lazily. Declare 5242887 bytes. Expected operation sequence: `create, part:1, part:2, complete`; metadata list stays in part order.
2. Yield two 7-byte chunks: reject because the first is a non-final part below the model's 5 MiB requirement, then abort. An empty source also aborts.
3. Make the producer throw `synthetic cancellation` after its first yield. Confirm abort and no successful completion. Confirm too many/few bytes fail the declared-length contract.
4. Inject a port whose `part` rejects: expect abort; if `abort` also rejects, inspect both AggregateError causes. The original error must not disappear behind the cleanup error.
5. Inject a port whose `complete` rejects. Explain why a real adapter needs an object/session reconciliation step before retrying, even though this local recorder has no completed objects.
6. Draft a restart worksheet: upload ID, tenant/key, confirmed part numbers/ETags, checksum intent, timestamp, failure, cleanup owner. A retry of a part uses the same number; a new upload session is a separate allocation. No real bytes or upload IDs leave your machine.

## Learner-owned architecture practice

Draw this yourself on paper or in your own drawing tool; no diagram is generated for you.

- [ ] Draw producer, bounded assembler, service and multipart storage boundary yourself.
- [ ] Label pending/part-sent/completed/aborted and ambiguous completion states.
- [ ] Mark the backpressure await and memory bound plus producer assumptions.
- [ ] Add failed-abort reconciliation and the delayed lifecycle safety net.

## Verification and expected evidence

Review success, short non-final part, empty stream, cancellation, length mismatch, failed part, ambiguous completion and failed abort. The smoke command covers success/auth/cancellation; deliberately inject the other failures as described. No recorder result proves S3 part size enforcement, retry behavior, checksums or cloud cleanup.

From repository root, run the applicable local checks (Python 3 and Node.js >=22.18; no packages to install):

```sh
python3 -m json.tool labs/week-03-s3/examples/s3-policy-and-lifecycle.json
node --experimental-strip-types --input-type=module -e 'import("./labs/week-03-s3/examples/upload-contract.ts").then(m=>m.runLocalChecks()).then(console.log)'
node scripts/check-curriculum.mjs
```

Expected: JSON parses; the seam prints `PASS: local intent, authorization, two-part streaming and abort; no AWS calls`. JSON parsing checks syntax, not policy authorization; native Node execution strips TypeScript types rather than type-checking them. If TypeScript is already available, additionally run `tsc --noEmit --strict --target ES2022 --module nodenext labs/week-03-s3/examples/upload-contract.ts`. Do not install dependencies for this lesson. The curriculum checker can still report missing later weeks during staged implementation, including the planned Day 16 target.

Open [day-14.html](day-14.html), submit incomplete answers, then answer all five and read the explanations. Reload to inspect saved answers/checklist/score; reset only this day. Storage key: `aws-training-week03-day14`. If local-file storage is blocked or corrupt, the page reports an in-memory fallback. Save your reasoning in a private worksheet if persistence is unavailable.

## Definition of done

- [ ] Complete the local decisions with reasons and expected evidence.
- [ ] Draw your own architecture using the acceptance list.
- [ ] Score at least 4/5 and explain corrections.
- [ ] Explain S3/KMS/CRR cost and cleanup boundaries without performing live actions.
- [ ] Distinguish local/static evidence from unverified AWS behavior and Nest runtime wiring.

## Key takeaways

Streaming needs bounded producers, explicit session state and a cleanup path; a lost completion response needs reconciliation.

## Official references

- [Multipart upload process and costs](https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html)
- [Aborting incomplete multipart uploads](https://docs.aws.amazon.com/AmazonS3/latest/userguide/abort-mpu.html)
- [SSE-KMS encryption and permissions](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html)
- [S3 pricing](https://aws.amazon.com/s3/pricing/)

Revalidate current prices, quotas, lifecycle behavior, key permissions, Region availability and console labels before separately approved live use. These references do not authorize deployment.

## Next lesson

[Next: Day 15 — Cross-Region Replication (CRR) & Storage Cost Optimization](../day-15/day-15-notes.md) · [Week overview](../README.md)
