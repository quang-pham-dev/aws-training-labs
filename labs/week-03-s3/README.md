# Week 03 — S3 storage and NestJS integration

All five lessons and standalone quizzes are available. Build a local invoice-storage decision set and dependency-free NestJS-compatible upload seam without an AWS account.

| Day | Notes | Standalone exercise |
|---|---|---|
| 11 | [Amazon S3 Storage Classes & Lifecycle Transitions](day-11/day-11-notes.md) | [Day 11 quiz](day-11/day-11.html) |
| 12 | [Bucket Policies, Block Public Access & KMS Server-Side Encryption](day-12/day-12-notes.md) | [Day 12 quiz](day-12/day-12.html) |
| 13 | [NestJS Backend: Secure File Upload via Presigned URLs](day-13/day-13-notes.md) | [Day 13 quiz](day-13/day-13.html) |
| 14 | [S3 Multipart Uploads & Large File Streaming](day-14/day-14-notes.md) | [Day 14 quiz](day-14/day-14.html) |
| 15 | [Cross-Region Replication (CRR) & Storage Cost Optimization](day-15/day-15-notes.md) | [Day 15 quiz](day-15/day-15.html) |

## Completion path and deliverable

Spend 60 minutes per day: concepts, synthetic hands-on, your own architecture drawing, verification and quiz (target 4/5). A browser/editor covers the reasoning path. Node.js >=22.18 runs the TypeScript seam with built-in type stripping; Python 3 parses JSON. Type-check with an already available TypeScript compiler if present. Install no dependencies.

Deliver five storage-class decisions, a deny-policy/encryption worksheet, an authorized upload-intent contract, multipart success/failure/reconciliation evidence, and a two-Region ownership/retention/cost worksheet. Draw your own storage and integration architecture using each day's checklist. No new architecture diagram is supplied.

- [S3 policy and lifecycle bundle](examples/s3-policy-and-lifecycle.json): synthetic objects, explicit ownership/public-access/KMS controls, lifecycle and replication review cases. It is a local reasoning bundle with placeholders, not an API payload or deployment template. Denies alone do not grant access.
- [Upload contract](examples/upload-contract.ts): plain service, injectable storage boundary, deterministic recording adapter, bounded preassembled-part streaming and `runLocalChecks()`. No AWS SDK or Nest installation; the provider shape can be used in an existing Nest module. Real HTTP/auth/SDK wiring, signatures, checksums, durable resumability and production IDs remain implementation work beyond this seam.

Run from repository root:

```sh
python3 -m json.tool labs/week-03-s3/examples/s3-policy-and-lifecycle.json
node --experimental-strip-types --input-type=module -e 'import("./labs/week-03-s3/examples/upload-contract.ts").then(m=>m.runLocalChecks()).then(console.log)'
node scripts/check-curriculum.mjs
```

Expected smoke result: `PASS: local intent, authorization, two-part streaming and abort; no AWS calls`. JSON parsing and Node type stripping are not policy validation or TypeScript type-checking. With an existing compiler, run `tsc --noEmit --strict --target ES2022 --module nodenext labs/week-03-s3/examples/upload-contract.ts`. Missing later-week targets may keep the overall checker red during staged implementation; retain the exact Day 16 target.

## Safety, cost and cleanup

**Required path: local-only, synthetic, zero cloud spend.** Use a local editor, paper and a browser. Node.js >=22.18 is needed only to run the dependency-free TypeScript seam; Python 3 can parse the JSON. No dependency installation, AWS credentials, account, login, SDK calls or live resources are required. `ap-southeast-1` is a design reference only. Never enter secrets, real account IDs or customer invoices. This week supplies no architecture diagrams: draw your own.

**Optional live S3/KMS/CRR work is potentially billable and outside this procedure.** S3 storage, requests, retrieval, transitions, minimum billable size/duration, noncurrent versions, incomplete multipart parts and transfer can cost money. KMS customer-managed keys and requests have separate charges. CRR adds destination storage, replication requests, inter-Region transfer and possibly KMS, metrics/RTC or batch-job charges. Credits and budget alerts do not guarantee zero spend. Before any separately approved live variant, verify identity/account/role, source and destination Regions, least-privilege S3/KMS permissions, current pricing/quotas, budget and cleanup owner.

**Cleanup boundary:** required work needs only this day's quiz reset and disposable local scratch-file deletion. For separately approved live work, stop writers/replication first; reconcile in-flight uploads and abort incomplete sessions; inventory and remove only approved object versions, delete markers and replicas in both buckets, subject to retention/Object Lock. Lifecycle expiry of a current object may leave a delete marker and billable versions. Disabling replication does not delete replicas. Remove dedicated rules/roles/metrics/buckets only after ownership checks. Retain KMS keys needed to decrypt retained source/replica data; schedule deletion only after approved dependency review and waiting-period review. Recheck residual storage, requests and key charges. Never run blanket cleanup against shared data.

## Navigation

[Previous: Day 10 — VPC baseline](../week-02-networking/day-10/day-10-notes.md) · [Curriculum roadmap](../../docs/README.md) · [Next week: Day 16 — EC2 compute](../week-04-lambda/day-16/day-16-notes.md) (planned).
