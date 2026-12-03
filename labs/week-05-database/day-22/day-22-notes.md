# RDS Automated Backups, Snapshots & Point-in-Time Recovery (PITR)

> **AWS Training · Week 05 / Day 22** · 60 minutes · Relational, NoSQL and caching
> [Week overview](../README.md) · [Previous: Day 21](../day-21/day-21-notes.md) · [Interactive exercise](day-22.html)

## Learning outcomes

- [ ] Choose snapshot versus PITR for a stated recovery objective.
- [ ] Replay a synthetic log to a safe pre-error point without modifying the source.
- [ ] Plan validation, cutover and residual-backup cleanup.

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

Automated backups combine retained snapshots and transaction logs for recovery within the available window. Manual snapshots preserve a chosen checkpoint and have their own retention/cleanup ownership. Neither a read replica nor a standby is a historical backup: unwanted changes can propagate. Recovery objectives should state acceptable data loss (RPO) and time to restore service (RTO).

For a DB instance, PITR creates a new instance and endpoint rather than rewinding the source. Choose a time within earliest/latest restorable bounds and before the unwanted transaction. The latest restorable time can trail current time. A manual snapshot restores its checkpoint; it does not by itself supply arbitrary later points. This lesson uses fixed timestamps, not an AWS recovery guarantee.

Validate restored data, permissions, network isolation, engine parameters and application compatibility before cutover. Reconcile legitimate transactions after the chosen point, avoid dual writers, and preserve the source for investigation under retention policy. Include provisioning, data initialization, validation and endpoint cutover in RTO; a successful restore API response is insufficient.

## Required local hands-on

Shared fixture: [synthetic ERP access patterns](../examples/erp-access-patterns.json). Treat the relational snapshot, later replay state and DynamoDB view as separate teaching stages, not synchronized live databases. All code below uses Node.js built-ins only; run from repository root.

1. Use the JSON snapshot at 09:00 UTC, approval at 09:05, atomic line+total update at 09:06 and bad delete at 09:07. Confirm restoreTarget 09:06 is within the synthetic latestRestorableTime of 09:06:30.
2. Run the replay below. Compare the untouched original snapshot, simulated corrupted current source and isolated restored copy. State why copying the final source into a replica cannot recover the deleted invoice.
3. Write a restore runbook: detect/freeze affected writes, pick target, restore into isolated destination, check invoice/line totals and tenant scope, reconcile later good operations, approve cutover with a single writer, monitor and retain evidence.
4. Assume detection at 09:10, target 09:06 and service restored at 09:25. Record the 4-minute rollback gap (not all four minutes necessarily contain good writes), 15-minute detection-to-service interval and 18-minute incident-to-service interval. Compare these to an explicit business RPO/RTO; the arithmetic is not a measured AWS SLA.

```sh
node <<'JS'
const assert = require('node:assert/strict');
const fs = require('node:fs');
const f = JSON.parse(fs.readFileSync('labs/week-05-database/examples/erp-access-patterns.json'));
const replay = target => {
  assert.ok(target >= f.recovery.snapshotAt && target <= f.recovery.latestRestorableTime);
  return apply(target);
};
function apply(target) {
  let invoice = structuredClone(f.relational.invoices[0]);
  const lines = structuredClone(f.relational.lines);
  for (const tx of f.recovery.transactions.filter(t => t.at <= target)) {
    if (tx.op === 'approve') invoice.status = 'APPROVED';
    if (tx.op === 'addLine') {
      lines.push({tenantId: invoice.tenantId, invoiceId: invoice.invoiceId,
        lineId: tx.lineId, amountCents: tx.amountCents});
      invoice.totalCents += tx.amountCents; // one synthetic atomic operation
    }
    if (tx.op === 'badDelete') { invoice = null; lines.length = 0; }
  }
  if (invoice) assert.equal(invoice.totalCents, lines.reduce((n,l) => n+l.amountCents,0));
  return {invoice, lines};
}
const restored = replay(f.recovery.restoreTarget);
const current = apply('2026-01-01T09:10:00Z');
assert.equal(current.invoice, null);
assert.equal(restored.invoice.totalCents, 1500);
assert.equal(restored.invoice.status, 'APPROVED');
assert.equal(restored.lines.length, 2);
assert.equal(f.relational.invoices[0].totalCents, 1000);
assert.throws(() => replay('2026-01-01T09:08:00Z'));
console.log({snapshotTotal: f.relational.invoices[0].totalCents,
  current: current.invoice, restoredTotal: restored.invoice.totalCents,
  restoredStatus: restored.invoice.status, lines: restored.lines.length});
JS
```

## Learner-owned architecture exercise

Draw your own architecture on paper or in your own drawing tool. No completed diagram is supplied or generated. Acceptance checklist:

- [ ] Draw the source, snapshot/log history and a separate restored destination yourself.
- [ ] Mark the bad transaction, selected restore point, validation gate and single-writer cutover.
- [ ] Annotate snapshot retention, potential good-write reconciliation and cleanup owner.

## Verification and expected evidence

Expected: snapshot total 1000/DRAFT; current source null after the bad delete; restored total 1500/APPROVED with two lines. Assertions reject an invalid target and verify the original snapshot is unchanged. This is JSON replay, not SQL recovery or measured RDS PITR.

Save predictions, output and the failure/recovery reasoning in a private synthetic worksheet. Also run:

```sh
node -e 'JSON.parse(require("node:fs").readFileSync("labs/week-05-database/examples/erp-access-patterns.json")); console.log("PASS JSON")'
node scripts/check-curriculum.mjs
```

The curriculum checker is static evidence only. During staged implementation, later-week missing files can keep it red; retain the exact Day 26 next target. No local result proves AWS replication, recovery timing, production capacity, IAM or current prices.

Open [day-22.html](day-22.html). Submit incomplete answers; then complete all five, inspect score/explanations, reload to confirm answers/checklist/score restore, and reset this day only. Storage key: `aws-training-week05-day22`. Blocked or corrupt storage falls back to in-memory progress for the visit.

## Definition of done

- [ ] Complete the local exercise with expected output and explain each assertion.
- [ ] Save the day's decision/failure worksheet and learner-drawn architecture.
- [ ] Score at least 4/5, review corrections and verify day-specific persistence/reset.
- [ ] Explain optional RDS/DynamoDB/ElastiCache costs and residual-resource cleanup.
- [ ] Distinguish local reasoning/code evidence from unverified live AWS behavior.

## Key takeaways

Prove recovery with data invariants and cutover evidence, not just backup existence.

## Official references

- [RDS backup overview](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.html)
- [Restoring a DB instance to a specified time](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html)
- [Restoring from a snapshot](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html)

Revalidate current pricing, quotas, engine/deployment capabilities, Region availability and console labels before separately authorized live work. References do not authorize deployment.

## Next lesson

[Next: Day 23 — DynamoDB Core Concepts: Partition Keys, Sort Keys & Indexes (GSI/LSI)](../day-23/day-23-notes.md) · [Week overview](../README.md)
