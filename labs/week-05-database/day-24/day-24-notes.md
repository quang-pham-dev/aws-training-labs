# DynamoDB Single-Table Design for High-Throughput Workloads

> **AWS Training · Week 05 / Day 24** · 60 minutes · Relational, NoSQL and caching
> [Week overview](../README.md) · [Previous: Day 23](../day-23/day-23-notes.md) · [Interactive exercise](day-24.html)

## Learning outcomes

- [ ] Choose single-table denormalization from named access patterns.
- [ ] Calculate size-rounded read/write demand including a projected GSI.
- [ ] Design conditional writes, index removal and hot-key mitigation.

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

Single-table design colocates related entity types for known queries; it does not supply SQL joins, foreign keys or automatic cross-item invariants. The reference relational invoice/line constraints still need explicit application/transaction design when modeled in DynamoDB. Keep RDS for relational transaction/reporting needs unless a concrete access pattern justifies another store; this exercise does not mandate an ERP migration.

For the declared independent nontransactional GetItem workload, round each 5 KiB item to two 4 KiB read units: at 20 reads/s, 40 strong RCUs or 20 eventual RCUs. Each 1.5 KiB base write rounds to two 1 KiB units: at 10 writes/s, 20 WCUs; one 0.5 KiB index entry per write adds 10 GSI WCUs. These are provisioned demand estimates, not prices or maximum throughput. Query aggregation, transactional operations, retries, item/attribute overhead and index key changes require their own accounting.

On-demand avoids choosing provisioned throughput but still bills requests and needs hot-key, throttling and growth analysis. The tenant/month OPEN GSI can concentrate a large tenant even when invoice primary keys distribute well. Shard only with measured need: deterministic shard keys require querying/merging multiple partitions with pagination. Removing the time bucket or using status alone makes the hotspot worse.

Use a conditional version/state check for status transitions; a stale retry must not apply twice. Paying an invoice removes sparse GSI keys in the same base-item update; the GSI catches up asynchronously. A line+total change spanning items needs a transaction or an explicitly reconciled workflow. Single-table layout does not itself make it atomic.

## Required local hands-on

Shared fixture: [synthetic ERP access patterns](../examples/erp-access-patterns.json). Treat the relational snapshot, later replay state and DynamoDB view as separate teaching stages, not synchronized live databases. All code below uses Node.js built-ins only; run from repository root.

1. Run the capacity calculation from the JSON assumptions. Save each rounding step and separate base versus GSI writes. Change readItemBytes from 5120 to 4096 in a scratch copy and predict half the strong-read demand.
2. Run the conditional transition model. One OPEN/version=1 → PAID/version=2 update succeeds; a duplicate version=1 update fails. Confirm the original fixture remains unchanged, and that an attempted demo-b update fails.
3. Document an actual DynamoDB UpdateItem condition on tenant/state/version and REMOVE of both GSI key attributes; explain that the local function is not an SDK call. Re-read the base header when index results are stale. Do not promise exactly-once delivery or zero lag.
4. Compare normalized SQL constraints with this item collection. For adding a line, list atomic line insert/header-version/total changes, transaction capacity overhead and retry reconciliation. Propose a tenant/month/shard GSI only if workload evidence warrants fan-out; preserve all three access patterns.

```sh
node <<'JS'
const assert = require('node:assert/strict');
const fs = require('node:fs');
const f = JSON.parse(fs.readFileSync('labs/week-05-database/examples/erp-access-patterns.json'));
const c = f.capacity;
const strongRCU = Math.ceil(c.readItemBytes/4096)*c.readsPerSecond;
const baseWCU = Math.ceil(c.writeItemBytes/1024)*c.writesPerSecond;
const gsiWCU = Math.ceil(c.indexEntryBytes/1024)*c.writesPerSecond;
assert.deepEqual([strongRCU, strongRCU/2, baseWCU, gsiWCU], [40,20,20,10]);
let header = structuredClone(f.dynamo.items[0]);
function pay(tenant, expectedVersion) {
  if (header.tenantId !== tenant || header.version !== expectedVersion || header.status !== 'OPEN')
    throw Error('conditional conflict');
  header = {...header, status: 'PAID', version: header.version+1};
  delete header.GSI1PK; delete header.GSI1SK;
}
assert.throws(() => pay('demo-b',1), /conditional conflict/);
pay('demo-a',1);
assert.throws(() => pay('demo-a',1), /conditional conflict/);
assert.equal(header.status, 'PAID');
assert.equal(header.version, 2);
assert.equal(header.GSI1PK, undefined);
assert.equal(f.dynamo.items[0].status, 'OPEN');
console.log({strongRCU, eventualRCU: strongRCU/2, baseWCU, gsiWCU,
  status: header.status, version: header.version, sparseKeysRemoved: !header.GSI1PK});
JS
```

## Learner-owned architecture exercise

Draw your own architecture on paper or in your own drawing tool. No completed diagram is supplied or generated. Acceptance checklist:

- [ ] Draw invoice metadata/lines, the sparse tenant/month GSI and a version-guarded write yourself.
- [ ] Mark the hot index partition, optional shard fan-out and additional write/storage costs.
- [ ] Mark transaction boundaries, stale-index checks and SQL invariants that require explicit replacement.

## Verification and expected evidence

Expected: strongRCU 40, eventualRCU 20, baseWCU 20, gsiWCU 10; PAID version 2 with GSI keys removed; duplicate and wrong-tenant transitions rejected. This model is not a distributed conditional write, database transaction or capacity benchmark.

Save predictions, output and the failure/recovery reasoning in a private synthetic worksheet. Also run:

```sh
node -e 'JSON.parse(require("node:fs").readFileSync("labs/week-05-database/examples/erp-access-patterns.json")); console.log("PASS JSON")'
node scripts/check-curriculum.mjs
```

The curriculum checker is static evidence only. During staged implementation, later-week missing files can keep it red; retain the exact Day 26 next target. No local result proves AWS replication, recovery timing, production capacity, IAM or current prices.

Open [day-24.html](day-24.html). Submit incomplete answers; then complete all five, inspect score/explanations, reload to confirm answers/checklist/score restore, and reset this day only. Storage key: `aws-training-week05-day24`. Blocked or corrupt storage falls back to in-memory progress for the visit.

## Definition of done

- [ ] Complete the local exercise with expected output and explain each assertion.
- [ ] Save the day's decision/failure worksheet and learner-drawn architecture.
- [ ] Score at least 4/5, review corrections and verify day-specific persistence/reset.
- [ ] Explain optional RDS/DynamoDB/ElastiCache costs and residual-resource cleanup.
- [ ] Distinguish local reasoning/code evidence from unverified live AWS behavior.

## Key takeaways

Single-table design trades flexible querying for deliberate keys, duplicated projections and explicit consistency/invariant work.

## Official references

- [DynamoDB data modeling](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-modeling-nosql.html)
- [Read/write capacity modes](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/capacity-mode.html)
- [Read/write operations and capacity](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/read-write-operations.html)
- [Condition expressions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html)

Revalidate current pricing, quotas, engine/deployment capabilities, Region availability and console labels before separately authorized live work. References do not authorize deployment.

## Next lesson

[Next: Day 25 — Database Caching with Amazon ElastiCache (Redis)](../day-25/day-25-notes.md) · [Week overview](../README.md)
