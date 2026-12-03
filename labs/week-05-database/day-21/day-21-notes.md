# RDS Multi-AZ vs. Read Replicas

> **AWS Training · Week 05 / Day 21** · 60 minutes · Relational, NoSQL and caching
> [Week overview](../README.md) · [Previous: Day 20](../../week-04-lambda/day-20/day-20-notes.md) · [Interactive exercise](day-21.html)

## Learning outcomes

- [ ] Separate availability, read scaling and recovery objectives.
- [ ] Route freshness-sensitive ERP requests to the authoritative writer.
- [ ] Explain failover reconnection and ambiguous-write reconciliation.

## 60-minute learning plan

| Time | Activity | Evidence |
|---|---|---|
| 00–15 | Concepts and trade-offs | Explain the learning outcomes |
| 15–35 | Local synthetic exercise | Predictions and observed output |
| 35–45 | Learner drawing | Your own acceptance checklist |
| 45–55 | Verification and failure reasoning | Worksheet and assertions |
| 55–60 | Standalone quiz | At least 4/5 and corrected explanations |

## Safety, cost and cleanup

**Required path: local-only, synthetic, zero cloud spend.** Use an editor, browser and Node.js >=18; no packages, database server, Docker, AWS account, credentials, SDK or live resources are needed. Run commands from repository root. `ap-southeast-1` is a design reference only. Keep worksheets synthetic and private. Architecture drawings are learner-owned.

**Optional live RDS/DynamoDB/ElastiCache work is potentially billable and outside this procedure.** Before separately authorized live work, verify account/role identity, Region, least-privilege permissions, current engine/service availability, pricing, quotas, budget, lab expiry and cleanup owner. Credits, free allowances and budget alerts are not spend caps. RDS instances, Multi-AZ/read replicas, storage/IOPS, retained snapshots/backups and transfer can cost money; restores create additional billable instances. DynamoDB requests/provisioned capacity, indexes, storage, backups/PITR and optional global tables incur costs. ElastiCache nodes or serverless capacity, snapshots and transfer can incur costs; NAT, logs and monitoring may add charges. No live commands are required or supplied.

**Cleanup boundary:** local work needs only quiz reset and disposal of your own scratch files. For separately authorized live work, stop lab traffic and review dependencies; remove only dedicated lab RDS instances including restored copies/read replicas, DynamoDB tables and ElastiCache caches/replication groups. Review final/manual snapshots, retained automated backups, DynamoDB backups/exports, cache snapshots, logs and dedicated network resources separately for retention and residual billing. Stopping RDS is not permanent cleanup and storage can still be charged. Preserve shared data, networks, keys and backups; retain any required recovery evidence before approved deletion. Verify the resource inventory and residual charges. This lesson executes no cleanup operation.

## Focused concepts and trade-offs

Use the reference PostgreSQL ERP model to compare three choices. A Multi-AZ DB instance has a synchronous standby for availability; that standby does not serve application reads. An asynchronous read replica serves read traffic through its own endpoint and may lag. A Multi-AZ DB cluster is a different deployment with readable standbys; do not generalize the DB-instance restriction to clusters. Neither deployment choice replaces backups.

Read scaling changes application routing. A finance report may tolerate explicitly bounded staleness; an invoice approval screen should read the writer when read-after-write freshness matters. Read replicas do not automatically split application queries. Promotion, engine capabilities and failover behavior must be designed separately.

Failover interrupts connections; refresh endpoint resolution, reconnect with bounded retries/backoff and reconcile unknown write outcomes using an idempotency/business key. Do not blindly repeat an ambiguous payment. Multi-AZ availability does not undo accidental deletes; corruption or bad writes can replicate.

## Required local hands-on

Shared fixture: [synthetic ERP access patterns](../examples/erp-access-patterns.json). Treat the relational snapshot, later replay state and DynamoDB view as separate teaching stages, not synchronized live databases. All code below uses Node.js built-ins only; run from repository root.

1. Read the relational rows in the shared JSON. In a worksheet model tenant/invoice composite keys, line foreign keys, integer cents and one transaction maintaining the total. Explain why an invoice from another tenant cannot satisfy that foreign key.
2. Run the local routing model below. Writer version 2 versus replica version 1 is an injected lag scenario, not a measurement. Predict each route before running it; a freshness-critical read must never be sent to the lagged replica.
3. Write a failure table: writer AZ loss → reconnect/failover; stale report → freshness contract; accidental DELETE → recovery exercise on Day 22. Add detection, user impact, bounded retry and reconciliation to each row.
4. For a lost approval response, record the invoice/business operation key, query its committed result on the writer, then decide whether retry is safe. No source data is changed by this model.

```sh
node <<'JS'
const assert = require('node:assert/strict');
const fs = require('node:fs');
const f = JSON.parse(fs.readFileSync('labs/week-05-database/examples/erp-access-patterns.json'));
const writer = {...f.relational.invoices[0], version: 2, status: 'APPROVED'};
const replica = {...writer, version: 1, status: 'DRAFT'};
const read = freshness => structuredClone(freshness === 'required' ? writer : replica);
assert.equal(read('report').version, 1);
assert.equal(read('required').version, 2);
assert.equal(writer.tenantId, 'demo-a');
console.log({writerVersion: writer.version, replicaVersion: replica.version,
  reportVersion: read('report').version, approvalVersion: read('required').version});
JS
```

## Learner-owned architecture exercise

Draw your own architecture on paper or in your own drawing tool. No completed diagram is supplied or generated. Acceptance checklist:

- [ ] Draw application, writer AZ, standby AZ and separate read replica yourself.
- [ ] Mark synchronous versus asynchronous replication, read/write endpoints and the freshness-sensitive route.
- [ ] Annotate failover reconnection, unknown writes and the separate backup boundary.

## Verification and expected evidence

Expected: writer-version 2, replica-version 1, report-version 1, approval-version 2; all assertions pass. The AZ failure/retry worksheet is reasoning only; this does not simulate PostgreSQL replication, DNS or RDS failover.

Save predictions, output and the failure/recovery reasoning in a private synthetic worksheet. Also run:

```sh
node -e 'JSON.parse(require("node:fs").readFileSync("labs/week-05-database/examples/erp-access-patterns.json")); console.log("PASS JSON")'
node scripts/check-curriculum.mjs
```

The curriculum checker is static evidence only. During staged implementation, later-week missing files can keep it red; retain the exact Day 26 next target. No local result proves AWS replication, recovery timing, production capacity, IAM or current prices.

Open [day-21.html](day-21.html). Submit incomplete answers; then complete all five, inspect score/explanations, reload to confirm answers/checklist/score restore, and reset this day only. Storage key: `aws-training-week05-day21`. Blocked or corrupt storage falls back to in-memory progress for the visit.

## Definition of done

- [ ] Complete the local exercise with expected output and explain each assertion.
- [ ] Save the day's decision/failure worksheet and learner-drawn architecture.
- [ ] Score at least 4/5, review corrections and verify day-specific persistence/reset.
- [ ] Explain optional RDS/DynamoDB/ElastiCache costs and residual-resource cleanup.
- [ ] Distinguish local reasoning/code evidence from unverified live AWS behavior.

## Key takeaways

Availability, read scaling and recovery solve different failures. Make freshness and ambiguous-write behavior explicit.

## Official references

- [RDS Multi-AZ deployment types](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.html)
- [DB instance read replicas](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html)

Revalidate current pricing, quotas, engine/deployment capabilities, Region availability and console labels before separately authorized live work. References do not authorize deployment.

## Next lesson

[Next: Day 22 — RDS Automated Backups, Snapshots & Point-in-Time Recovery (PITR)](../day-22/day-22-notes.md) · [Week overview](../README.md)
