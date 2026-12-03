# Cross-Region Replication (CRR) & Storage Cost Optimization

> **AWS Training · Week 03 / Day 15** · 60 minutes · S3 storage and integration
> [Week overview](../README.md) · [Previous: Day 14](../day-14/day-14-notes.md) · [Interactive exercise](day-15.html)

## Learning outcomes

- [ ] Define CRR prerequisites, ownership and encryption responsibilities.
- [ ] Separate replication lag/failure from backup and deletion policy.
- [ ] Build a qualitative two-Region cost and cleanup model.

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

Cross-Region Replication asynchronously copies eligible object versions between buckets in different Regions. Both buckets need versioning, appropriate replication role/trust and destination access. A destination using bucket owner enforced owns its replicas; cross-account policies still require explicit review. Ordinary live rules cover eligible new writes, not automatic historical backfill; existing data needs a separately scoped batch replication decision. CRR is not an automatic application failover or an independent point-in-time backup policy.

SSE-KMS replication requires explicit encrypted-object selection, source decrypt and destination encrypt permissions, and a valid destination-Region key with appropriate key policy. A replication rule saved successfully does not prove every replica can be written or decrypted. Track per-object/version status, lag and failures against your recovery-point objective. A source write can succeed while replication fails. Source KMS key access and destination ownership must have named owners.

Delete-marker replication depends on rule configuration and eligibility; source lifecycle-generated delete markers and explicit version deletions are not a blanket mirrored cleanup mechanism. Destination retention/lifecycle is independently managed. Disabling a rule stops future replication but leaves stored replicas. Retention/Object Lock or other dependencies can block deletion. A repair or batch backfill may itself cost money.

## Required local hands-on

Shared artifacts: [S3 policy/lifecycle review bundle](../examples/s3-policy-and-lifecycle.json) and [local upload seam](../examples/upload-contract.ts). Use synthetic invoices only.

Use `replicationReview` in the JSON as a synthetic worksheet, never as an API payload. Source is the design reference `ap-southeast-1`; destination `ap-northeast-1` is an independent design choice with no account discovery.

1. Assign source data owner, destination bucket owner, replication-role owner, KMS owners, recovery operator and cleanup approver. Record source/destination versioning and destination bucket-owner-enforced intent.
2. Diagnose three paper events: PENDING exceeds the chosen recovery-point target → investigate lag; FAILED with denied destination key access → review destination KMS/role policy; a pre-rule invoice has no replica → evaluate scoped batch backfill. Do not claim remediation happened.
3. Explain why a source lifecycle expiry does not guarantee destination versions are removed. Decide replica retention and recovery objectives separately from source lifecycle.
4. Build a monthly symbolic model for 100 GiB source data and 20 GiB new/changed data, including noncurrent versions: source storage + destination storage + PUT/replication requests + inter-Region transfer of copied bytes + KMS key/request costs + lifecycle/retrieval + optional metrics/RTC/batch costs. The 20 GiB is an input assumption, not a pricing quote; bytes rewritten/versioned can exceed logical growth.
5. Compare selective `invoices/` replication, all-prefix replication and no CRR with another recovery method. Defend data loss exposure and recovery testing, not merely cost.
6. Write an ordered cleanup review for both Regions using this day's boundary: stop writes/rules, reconcile parts, inventory versions/markers/replicas and retention, remove only approved data, retain necessary keys, then inspect residual bills. Do not perform cloud cleanup.

## Learner-owned architecture practice

Draw this yourself on paper or in your own drawing tool; no diagram is generated for you.

- [ ] Draw two Region boundaries and private versioned buckets yourself.
- [ ] Label source/destination owners, replication role and each Region-specific KMS key.
- [ ] Mark asynchronous lag, failure investigation and the recovery-point objective.
- [ ] Add independent destination retention and two-Region cleanup approval boundaries.

## Verification and expected evidence

Your worksheet names all owners, versioning/KMS prerequisites, three diagnostic decisions and each symbolic cost component. It explains historical backfill and non-mirrored deletion. A local calculation cannot prove CRR timing, replica integrity, key access, recovery or current AWS price.

From repository root, run the applicable local checks (Python 3 and Node.js >=22.18; no packages to install):

```sh
python3 -m json.tool labs/week-03-s3/examples/s3-policy-and-lifecycle.json
node --experimental-strip-types --input-type=module -e 'import("./labs/week-03-s3/examples/upload-contract.ts").then(m=>m.runLocalChecks()).then(console.log)'
node scripts/check-curriculum.mjs
```

Expected: JSON parses; the seam prints `PASS: local intent, authorization, two-part streaming and abort; no AWS calls`. JSON parsing checks syntax, not policy authorization; native Node execution strips TypeScript types rather than type-checking them. If TypeScript is already available, additionally run `tsc --noEmit --strict --target ES2022 --module nodenext labs/week-03-s3/examples/upload-contract.ts`. Do not install dependencies for this lesson. The curriculum checker can still report missing later weeks during staged implementation, including the planned Day 16 target.

Open [day-15.html](day-15.html), submit incomplete answers, then answer all five and read the explanations. Reload to inspect saved answers/checklist/score; reset only this day. Storage key: `aws-training-week03-day15`. If local-file storage is blocked or corrupt, the page reports an in-memory fallback. Save your reasoning in a private worksheet if persistence is unavailable.

## Definition of done

- [ ] Complete the local decisions with reasons and expected evidence.
- [ ] Draw your own architecture using the acceptance list.
- [ ] Score at least 4/5 and explain corrections.
- [ ] Explain S3/KMS/CRR cost and cleanup boundaries without performing live actions.
- [ ] Distinguish local/static evidence from unverified AWS behavior and Nest runtime wiring.

## Key takeaways

CRR adds recovery options and independent costs, permissions, retention and cleanup responsibilities.

## Official references

- [S3 replication](https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication.html)
- [What S3 replicates](https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-what-is-isnot-replicated.html)
- [Replicating KMS-encrypted objects](https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-config-for-kms-objects.html)
- [Object Ownership](https://docs.aws.amazon.com/AmazonS3/latest/userguide/about-object-ownership.html)
- [S3 pricing](https://aws.amazon.com/s3/pricing/)
- [KMS pricing](https://aws.amazon.com/kms/pricing/)

Revalidate current prices, quotas, lifecycle behavior, key permissions, Region availability and console labels before separately approved live use. These references do not authorize deployment.

## Next lesson

[Next: Day 16 — EC2 Instance Types, Key Pairs, and User Data Scripts (planned)](../../week-04-lambda/day-16/day-16-notes.md) · [Week overview](../README.md)
