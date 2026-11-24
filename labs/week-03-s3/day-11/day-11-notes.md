# Amazon S3 Storage Classes & Lifecycle Transitions

> **AWS Training · Week 03 / Day 11** · 60 minutes · S3 storage and integration
> [Week overview](../README.md) · [Previous: Day 10](../../week-02-networking/day-10/day-10-notes.md) · [Interactive exercise](day-11.html)

## Learning outcomes

- [ ] Choose storage classes from access and recovery requirements.
- [ ] Calculate lifecycle eligibility for small and large invoice objects.
- [ ] Separate transitions, expiration and noncurrent-version retention.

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

An S3 object has a key, bytes and metadata; prefixes are key naming conventions rather than real directories. Storage class is a per-object choice. For the synthetic ERP, keep newly uploaded invoices in Standard while staff reconcile them. Standard-IA suits infrequent reads needing immediate access, but adds retrieval and minimum-duration/size charges. One Zone-IA trades AZ redundancy for cost and is unsuitable as the only copy of irreplaceable invoices. Intelligent-Tiering adds monitoring/automation economics; small objects need special attention. Glacier Instant Retrieval is different from Glacier Flexible Retrieval/Deep Archive, whose restore workflows add recovery delay. Verify class constraints before promising recovery times.

The fixture transitions qualifying current objects to Standard-IA after 30 days and Glacier Instant Retrieval after 120 days. It explicitly filters sizes greater than 131071 bytes, so exactly 128 KiB qualifies. Small 4 KiB invoices remain Standard. Lifecycle defaults/old configurations can differ: do not assume every small object transitions. Eligibility is not evidence of synchronous execution. The separate retention rule expires current objects at 365 days and noncurrent versions after 90 noncurrent days; that is a disposable training choice, not an ERP legal-retention recommendation.

## Required local hands-on

Shared artifacts: [S3 policy/lifecycle review bundle](../examples/s3-policy-and-lifecycle.json) and [local upload seam](../examples/upload-contract.ts). Use synthetic invoices only.

Read `syntheticObjects` and `LifecycleConfiguration` in the shared JSON. Before looking at `expectedClass`, classify each record at its stated age:

| Invoice key suffix | Size | Age | Expected eligible class |
|---|---:|---:|---|
| inv-small.pdf | 4096 bytes | 150 days | Standard: below filter |
| inv-active.pdf | 262144 bytes | 12 days | Standard |
| inv-warm.pdf | 262144 bytes | 45 days | Standard-IA |
| inv-archive.pdf | 262144 bytes | 150 days | Glacier Instant Retrieval |
| inv-boundary.pdf | 131072 bytes | 30 days | Standard-IA: strict greater-than 131071 |

1. Calculate the first qualifying day and the size boundary for each record. No actual files need to be uploaded.
2. Model a new version written on day 200: the prior version's 90-day noncurrent clock starts when it becomes noncurrent, not at original creation.
3. Explain why day-365 expiration in a versioned bucket is not proof that all data or charges disappear. Compare the separate noncurrent rule and delete markers.
4. Compare keeping 10,000 tiny objects in Standard versus moving them: per-object requests, minimum sizes/durations and retrieval can outweigh nominal GB savings. Use symbols, not invented AWS prices.
5. List who may approve invoice retention before replacing training expiration with a business rule.

## Learner-owned architecture practice

Draw this yourself on paper or in your own drawing tool; no diagram is generated for you.

- [ ] Draw client, backend and one private versioned bucket yourself.
- [ ] Label current/noncurrent versions and lifecycle clocks.
- [ ] Label a 4 KiB object excluded from transition but included in retention.
- [ ] Mark archive recovery expectations and the retention approver.

## Verification and expected evidence

All five classifications match the table; exactly 131072 bytes qualifies. Your worksheet explains noncurrent age, asynchronous transitions and version/delete-marker cleanup. No local fixture proves an AWS lifecycle rule executed.

From repository root, run the applicable local checks (Python 3 and Node.js >=22.18; no packages to install):

```sh
python3 -m json.tool labs/week-03-s3/examples/s3-policy-and-lifecycle.json
node --experimental-strip-types --input-type=module -e 'import("./labs/week-03-s3/examples/upload-contract.ts").then(m=>m.runLocalChecks()).then(console.log)'
node scripts/check-curriculum.mjs
```

Expected: JSON parses; the seam prints `PASS: local intent, authorization, two-part streaming and abort; no AWS calls`. JSON parsing checks syntax, not policy authorization; native Node execution strips TypeScript types rather than type-checking them. If TypeScript is already available, additionally run `tsc --noEmit --strict --target ES2022 --module nodenext labs/week-03-s3/examples/upload-contract.ts`. Do not install dependencies for this lesson. The curriculum checker can still report missing later weeks during staged implementation, including the planned Day 16 target.

Open [day-11.html](day-11.html), submit incomplete answers, then answer all five and read the explanations. Reload to inspect saved answers/checklist/score; reset only this day. Storage key: `aws-training-week03-day11`. If local-file storage is blocked or corrupt, the page reports an in-memory fallback. Save your reasoning in a private worksheet if persistence is unavailable.

## Definition of done

- [ ] Complete the local decisions with reasons and expected evidence.
- [ ] Draw your own architecture using the acceptance list.
- [ ] Score at least 4/5 and explain corrections.
- [ ] Explain S3/KMS/CRR cost and cleanup boundaries without performing live actions.
- [ ] Distinguish local/static evidence from unverified AWS behavior and Nest runtime wiring.

## Key takeaways

Storage cost depends on object count, size, access, recovery and retention, not only a storage price per GB.

## Official references

- [S3 storage classes](https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html)
- [Lifecycle transition considerations](https://docs.aws.amazon.com/AmazonS3/latest/userguide/lifecycle-transition-general-considerations.html)
- [Lifecycle rule elements](https://docs.aws.amazon.com/AmazonS3/latest/userguide/intro-lifecycle-rules.html)
- [S3 pricing](https://aws.amazon.com/s3/pricing/)

Revalidate current prices, quotas, lifecycle behavior, key permissions, Region availability and console labels before separately approved live use. These references do not authorize deployment.

## Next lesson

[Next: Day 12 — Bucket Policies, Block Public Access & KMS Server-Side Encryption](../day-12/day-12-notes.md) · [Week overview](../README.md)
