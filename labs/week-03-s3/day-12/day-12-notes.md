# Bucket Policies, Block Public Access & KMS Server-Side Encryption

> **AWS Training · Week 03 / Day 12** · 60 minutes · S3 storage and integration
> [Week overview](../README.md) · [Previous: Day 11](../day-11/day-11-notes.md) · [Interactive exercise](day-12.html)

## Learning outcomes

- [ ] Separate object ownership, authorization and public-access controls.
- [ ] Reason about explicit encryption headers and KMS permissions.
- [ ] Evaluate a deny-only policy without treating it as a complete grant.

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

Bucket owner enforced Object Ownership disables ACL-based access and makes the bucket owner own uploaded objects. Keep all four Block Public Access settings true. Neither ownership nor Block Public Access grants a backend permission, nor do they replace tenant authorization. Bucket/IAM policies and explicit denies still determine access. Do not add public-read ACLs to an upload path.

New S3 uploads have baseline SSE-S3 encryption; SSE-KMS adds a key policy/IAM boundary and key/request costs. The JSON deliberately requires explicit `aws:kms` and a designated key ARN header on invoice writes. A default bucket encryption setting alone does not satisfy that stricter deny policy: absent or wrong headers are denied. The ARN has placeholders and must not be used as a real target. This is a reasoning bundle, not one API request or deployable template.

A role still needs narrowly scoped S3 grants and appropriate KMS key-policy/IAM access (for example GenerateDataKey for upload, Decrypt for reads; multipart SSE-KMS needs both). Encryption does not prove the uploaded bytes are safe. The TLS deny excludes AWS service principals because service-to-service network context can differ; any real policy needs review of service roles, replication and all applicable policies.

## Required local hands-on

Shared artifacts: [S3 policy/lifecycle review bundle](../examples/s3-policy-and-lifecycle.json) and [local upload seam](../examples/upload-contract.ts). Use synthetic invoices only.

Inspect `BucketPolicy`, `PublicAccessBlockConfiguration`, `OwnershipControls` and `DefaultEncryption`. There are deny statements and no allow statements. Evaluate `policyReviewCases` in a private worksheet:

| Request | Expected decision boundary |
|---|---|
| HTTP invoice request by non-service principal | Explicit TLS deny |
| HTTPS invoice PUT with no encryption headers | Explicit encryption/key deny |
| HTTPS PUT with SSE-S3 or wrong KMS ARN | Explicit deny |
| HTTPS PUT with both expected KMS headers | Passes these denies; still needs IAM/key authorization |
| public-read ACL under bucket-owner-enforced mode | Invalid access design; keep ACLs disabled |

1. Identify bucket-level versus object-level resources in the TLS statement; identify the invoice-only scope of the encryption statements.
2. Explain why `Principal: "*"` in an explicit Deny is not a public Allow.
3. Describe a least-privilege upload role confined to the intended tenant prefix, and a separate read role. Do not put account identifiers or credentials into the fixture.
4. Diagnose a synthetic `AccessDenied` with correct headers: inspect identity policy, explicit denies, KMS key policy/grants and Region/key selection. A successful policy worksheet is not an IAM simulator.
5. Explain why deleting a KMS key to save money can destroy access to retained invoices and replicas.

## Learner-owned architecture practice

Draw this yourself on paper or in your own drawing tool; no diagram is generated for you.

- [ ] Draw separate authenticated tenant, S3 policy and KMS authorization boundaries.
- [ ] Label bucket owner enforced and all four public-access blocks.
- [ ] Mark explicit header requirements and separate upload/read privileges.
- [ ] Mark retained ciphertext as a dependency of key cleanup.

## Verification and expected evidence

Five policy cases have distinct reasons. The correctly encrypted request only passes the shown denies; it is not declared allowed. JSON syntax cannot establish policy validity, IAM authorization or KMS decryptability.

From repository root, run the applicable local checks (Python 3 and Node.js >=22.18; no packages to install):

```sh
python3 -m json.tool labs/week-03-s3/examples/s3-policy-and-lifecycle.json
node --experimental-strip-types --input-type=module -e 'import("./labs/week-03-s3/examples/upload-contract.ts").then(m=>m.runLocalChecks()).then(console.log)'
node scripts/check-curriculum.mjs
```

Expected: JSON parses; the seam prints `PASS: local intent, authorization, two-part streaming and abort; no AWS calls`. JSON parsing checks syntax, not policy authorization; native Node execution strips TypeScript types rather than type-checking them. If TypeScript is already available, additionally run `tsc --noEmit --strict --target ES2022 --module nodenext labs/week-03-s3/examples/upload-contract.ts`. Do not install dependencies for this lesson. The curriculum checker can still report missing later weeks during staged implementation, including the planned Day 16 target.

Open [day-12.html](day-12.html), submit incomplete answers, then answer all five and read the explanations. Reload to inspect saved answers/checklist/score; reset only this day. Storage key: `aws-training-week03-day12`. If local-file storage is blocked or corrupt, the page reports an in-memory fallback. Save your reasoning in a private worksheet if persistence is unavailable.

## Definition of done

- [ ] Complete the local decisions with reasons and expected evidence.
- [ ] Draw your own architecture using the acceptance list.
- [ ] Score at least 4/5 and explain corrections.
- [ ] Explain S3/KMS/CRR cost and cleanup boundaries without performing live actions.
- [ ] Distinguish local/static evidence from unverified AWS behavior and Nest runtime wiring.

## Key takeaways

Ownership, public access, transport, tenant authorization and key access are separate controls.

## Official references

- [Object Ownership](https://docs.aws.amazon.com/AmazonS3/latest/userguide/about-object-ownership.html)
- [Blocking public access](https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html)
- [SSE-KMS encryption and permissions](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html)
- [Bucket policy examples](https://docs.aws.amazon.com/AmazonS3/latest/userguide/example-bucket-policies.html)
- [KMS pricing](https://aws.amazon.com/kms/pricing/)

Revalidate current prices, quotas, lifecycle behavior, key permissions, Region availability and console labels before separately approved live use. These references do not authorize deployment.

## Next lesson

[Next: Day 13 — NestJS Backend: Secure File Upload via Presigned URLs](../day-13/day-13-notes.md) · [Week overview](../README.md)
