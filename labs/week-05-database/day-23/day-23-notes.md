# DynamoDB Core Concepts: Partition Keys, Sort Keys & Indexes (GSI/LSI)

> **AWS Training · Week 05 / Day 23** · 60 minutes · Relational, NoSQL and caching
> [Week overview](../README.md) · [Previous: Day 22](../day-22/day-22-notes.md) · [Interactive exercise](day-23.html)

## Learning outcomes

- [ ] Map ERP questions to partition and sort key conditions.
- [ ] Compare GSI and LSI lifecycle, consistency and cost trade-offs.
- [ ] Explain sparse indexes, pagination and tenant authorization boundaries.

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

Design from access patterns before writing items. The example groups one invoice under PK TENANT#<tenant>#INVOICE#<invoice>, with META and ordered LINE#001/002 sort keys. GetItem needs the full primary key. Query requires an exact partition key and can constrain its sort key; a filter after reading does not make a broad access efficient. Scan is not a default invoice lookup.

GSI1 groups OPEN summaries by tenant and month with date/invoice sort keys. Only items with the index keys participate, making it sparse; PAID metadata and lines are omitted. A GSI can use a different partition key, can be added after table creation, is eventually consistent and has separate storage/write costs (and separate capacity when provisioned). Project only needed fields.

An LSI uses the same partition key and an alternate sort key, is defined at table creation, shares table throughput and supports strong reads. Its item-collection size constraint is an additional design boundary. We omit it because no required same-invoice alternate ordering justifies it. The JSON is plain application data, not DynamoDB AttributeValue wire format or a deployable schema.

Tenant prefixes help key organization, but do not enforce authorization. Resolve tenant context from authenticated identity before constructing keys. Real Query results are paginated; consume LastEvaluatedKey with bounded work. A strongly consistent Query does not imply multi-item transactional snapshot isolation. Financial actions must revalidate authoritative state rather than trusting a stale index.

## Required local hands-on

Shared fixture: [synthetic ERP access patterns](../examples/erp-access-patterns.json). Treat the relational snapshot, later replay state and DynamoDB view as separate teaching stages, not synchronized live databases. All code below uses Node.js built-ins only; run from repository root.

1. Read accessPatterns and manually match each operation to its key condition, expected result and freshness requirement. List why the PAID invoice and demo-b invoice must not appear in demo-a OPEN results.
2. Run the local key-filter model. Predict 3 detail items, 1 OPEN result and total 1500. JavaScript filtering mimics selected results only; it does not estimate a real Query execution plan or simulate index propagation.
3. Propose a same-PK alternative sort and decide whether an LSI adds value. Record that it cannot be added to an existing table; evaluate rebuilding/migrating data before such a choice. Check current item-collection limits in the official reference before any live design.
4. Write a production query contract with authenticated tenant derivation, explicit consistency, allowed index, projected fields, page size/continuation and maximum page budget. For an OPEN invoice returned by GSI, re-read its header before approval.

```sh
node <<'JS'
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {dynamo: d} = JSON.parse(fs.readFileSync('labs/week-05-database/examples/erp-access-patterns.json'));
const detail = d.items.filter(i => i.PK === 'TENANT#demo-a#INVOICE#inv-101');
const open = d.items.filter(i => i.GSI1PK === 'TENANT#demo-a#OPEN#2026-01')
  .sort((a,b) => a.GSI1SK.localeCompare(b.GSI1SK));
assert.equal(new Set(d.items.map(i => i.PK+'|'+i.SK)).size, d.items.length);
assert.equal(detail.length, 3);
assert.deepEqual(open.map(i => i.invoiceId), ['inv-101']);
assert.equal(detail.filter(i => i.SK.startsWith('LINE#')).reduce((n,i) => n+i.amountCents,0),
  detail.find(i => i.SK === 'META').totalCents);
console.log({detailItems: detail.length, openInvoices: open.map(i => i.invoiceId), totalCents: open[0].totalCents});
JS
```

## Learner-owned architecture exercise

Draw your own architecture on paper or in your own drawing tool. No completed diagram is supplied or generated. Acceptance checklist:

- [ ] Draw base invoice item collections and the sparse OPEN index yourself.
- [ ] Annotate partition/sort keys, tenant scope, projection and eventual consistency.
- [ ] Mark omitted LSI rationale and authoritative base-table validation.

## Verification and expected evidence

Expected: detailItems 3, openInvoices [inv-101], totalCents 1500. The fixture has 5 items and no duplicate base keys. Synthetic filtering does not prove DynamoDB latency, permissions, pagination or consistency.

Save predictions, output and the failure/recovery reasoning in a private synthetic worksheet. Also run:

```sh
node -e 'JSON.parse(require("node:fs").readFileSync("labs/week-05-database/examples/erp-access-patterns.json")); console.log("PASS JSON")'
node scripts/check-curriculum.mjs
```

The curriculum checker is static evidence only. During staged implementation, later-week missing files can keep it red; retain the exact Day 26 next target. No local result proves AWS replication, recovery timing, production capacity, IAM or current prices.

Open [day-23.html](day-23.html). Submit incomplete answers; then complete all five, inspect score/explanations, reload to confirm answers/checklist/score restore, and reset this day only. Storage key: `aws-training-week05-day23`. Blocked or corrupt storage falls back to in-memory progress for the visit.

## Definition of done

- [ ] Complete the local exercise with expected output and explain each assertion.
- [ ] Save the day's decision/failure worksheet and learner-drawn architecture.
- [ ] Score at least 4/5, review corrections and verify day-specific persistence/reset.
- [ ] Explain optional RDS/DynamoDB/ElastiCache costs and residual-resource cleanup.
- [ ] Distinguish local reasoning/code evidence from unverified live AWS behavior.

## Key takeaways

Every index should answer a named question and carry a consistency and write-cost contract.

## Official references

- [DynamoDB secondary indexes](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/SecondaryIndexes.html)
- [Global secondary indexes](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GSI.html)
- [Local secondary indexes](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LSI.html)

Revalidate current pricing, quotas, engine/deployment capabilities, Region availability and console labels before separately authorized live work. References do not authorize deployment.

## Next lesson

[Next: Day 24 — DynamoDB Single-Table Design for High-Throughput Workloads](../day-24/day-24-notes.md) · [Week overview](../README.md)
