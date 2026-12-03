# Database Caching with Amazon ElastiCache (Redis)

> **AWS Training · Week 05 / Day 25** · 60 minutes · Relational, NoSQL and caching
> [Week overview](../README.md) · [Previous: Day 24](../day-24/day-24-notes.md) · [Interactive exercise](day-25.html)

## Learning outcomes

- [ ] Implement cache-aside through injected local cache/database boundaries.
- [ ] Verify TTL, invalidation, concurrent misses and cache-outage fallback.
- [ ] State distributed races, overload controls and authoritative-read limits.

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

Redis-compatible caching can reduce repeat reads; ElastiCache offers managed engine/deployment choices that must be checked for the target Region. Keep the database authoritative. Cache-aside reads cache first, loads the database on miss, then caches a copy. Keys include tenant, entity and schema version. TTL bounds ordinary staleness but is not an authorization or correctness guarantee; use the writer for financial decisions.

After a successful database commit, invalidate the relevant cache key. A failed DB write must not populate new cache state. Invalidation can fail or race a prior read that later fills stale data. The local generation counter below prevents that refill in one process only. Production needs a deliberate cross-process invalidation/version strategy, outbox/retry reconciliation when required and a stated stale-read budget.

Concurrent misses can stampede the database. Single-flight coalesces same-key loads in one process; TTL jitter and bounded refresh can spread expiry, while distributed locks need ownership, expiry and failure handling. Per-process coalescing does not coalesce across replicas. Cache get/set failures should fall back within a latency budget; DB failures must remain visible and must not be cached as successful data. Add circuit breaking, bounded connection pools/load concurrency, timeouts, load shedding and metrics so a cache outage cannot overwhelm the source.

The injected Map is disposable and bounded only by this tiny fixture; it is not Redis, a network client, an eviction policy or an ElastiCache failover test. Production ports need memory/key limits, serialization, timeouts, TLS/access control and observability. The local seam does not perform authentication and callers must derive the tenant from trusted context.

## Required local hands-on

Shared fixture: [synthetic ERP access patterns](../examples/erp-access-patterns.json). Treat the relational snapshot, later replay state and DynamoDB view as separate teaching stages, not synchronized live databases. All code below uses Node.js built-ins only; run from repository root.

1. Run the executable local cache seam. Trace first miss, repeat hit and TTL expiry using an injected clock; no real sleep or service is needed. Record database-call counts rather than inferring cache hits from timing.
2. Compare three simultaneous same-key misses with one load. Verify different tenant keys return distinct data. After a committed DB update, invalidate; the next read must return the new total. Explain why invalidation occurs after commit.
3. Toggle cache outage: read and population errors must still allow a healthy source read. Toggle source failure on a cold key: the call rejects, no success is cached, and a subsequent healthy call succeeds. A warm stale cache must not be used to authorize payments.
4. Exercise invalidation during an in-flight load as included below: the old reader may receive its earlier snapshot, but that stale result must not refill the cache. State that only a single process is covered. Write a distributed invalidation/outbox and DB-overload failure plan in your worksheet.

```sh
node <<'JS'
const assert = require('node:assert/strict');
function createReader({cache, load, now, ttlMs}) {
  const flights = new Map(), generations = new Map();
  const keyOf = (tenant, id) => JSON.stringify(['invoice:v1',tenant,id]);
  async function read(tenant,id) {
    const key = keyOf(tenant,id);
    try {
      const hit = await cache.get(key);
      if (hit && hit.generation === (generations.get(key)||0) && hit.expiresAt > now()) return structuredClone(hit.value);
    } catch { /* unavailable cache: use source */ }
    if (!flights.has(key)) {
      const generation = generations.get(key) || 0;
      const pending = (async () => {
        const value = await load(tenant,id); // source errors propagate
        if ((generations.get(key)||0) === generation) {
          try { await cache.set(key,{value: structuredClone(value), generation, expiresAt: now()+ttlMs}); }
          catch { /* cache population must not fail a healthy read */ }
        }
        return value;
      })();
      flights.set(key,pending);
    }
    const pending = flights.get(key);
    try { return structuredClone(await pending); }
    finally { if (flights.get(key) === pending) flights.delete(key); }
  }
  async function invalidate(tenant,id) {
    const key = keyOf(tenant,id);
    generations.set(key,(generations.get(key)||0)+1);
    // A new post-commit read must not join the old load.
    flights.delete(key);
    try { await cache.del(key); } catch { /* reconcile; TTL bounds this local example */ }
  }
  return {read,invalidate};
}
(async () => {
  const fs = require('node:fs');
  const f = JSON.parse(fs.readFileSync('labs/week-05-database/examples/erp-access-patterns.json'));
  let clock = 0, calls = 0, cacheDown = false, sourceDown = false;
  let gate = null, started = null;
  const data = new Map([['demo-a|inv-101',1500],['demo-a|inv-102',700],['demo-b|inv-201',900]]), entries = new Map();
  const cache = {
    async get(k) { if(cacheDown) throw Error('cache unavailable'); return entries.get(k); },
    async set(k,v) { if(cacheDown) throw Error('cache unavailable'); entries.set(k,v); },
    async del(k) { if(cacheDown) throw Error('cache unavailable'); entries.delete(k); }
  };
  const load = async (tenant,id) => {
    calls++;
    if(sourceDown) throw Error('source unavailable');
    if (!data.has(tenant+'|'+id)) throw Error('invoice not found');
    const snapshot = {totalCents: data.get(tenant+'|'+id)};
    if(started) started();
    if(gate) await gate;
    return snapshot;
  };
  const r = createReader({cache,load,now:()=>clock,ttlMs:f.cache.ttlMs});
  assert.equal((await r.read('demo-a','inv-101')).totalCents,1500);
  await r.read('demo-a','inv-101'); assert.equal(calls,1); // hit
  clock = f.cache.ttlMs; await r.read('demo-a','inv-101'); assert.equal(calls,2);
  data.set('demo-a|inv-101',1700); await r.invalidate('demo-a','inv-101'); // after commit
  assert.equal((await r.read('demo-a','inv-101')).totalCents,1700);
  await r.invalidate('demo-a','inv-101');
  const before = calls;
  await Promise.all([1,2,3].map(()=>r.read('demo-a','inv-101')));
  assert.equal(calls-before,1);
  assert.equal((await r.read('demo-b','inv-201')).totalCents,900);
  assert.equal((await r.read('demo-a','inv-102')).totalCents,700);
  await assert.rejects(r.read('demo-b','inv-101'), /invoice not found/);
  cacheDown = true; const bypass = calls;
  assert.equal((await r.read('demo-a','inv-101')).totalCents,1700);
  assert.equal(calls,bypass+1); cacheDown = false;
  await r.invalidate('demo-a','inv-101'); sourceDown = true;
  await assert.rejects(r.read('demo-a','inv-101'), /source unavailable/);
  sourceDown = false; assert.equal((await r.read('demo-a','inv-101')).totalCents,1700);
  await r.invalidate('demo-a','inv-101');
  let release;
  gate = new Promise(resolve => {release=resolve;});
  const loading = new Promise(resolve => {started=resolve;});
  const oldRead = r.read('demo-a','inv-101'); await loading;
  data.set('demo-a|inv-101',1900); await r.invalidate('demo-a','inv-101');
  gate = null; started = null; release();
  assert.equal((await oldRead).totalCents,1700); // old snapshot allowed for this reader
  assert.equal((await r.read('demo-a','inv-101')).totalCents,1900); // no stale refill
  console.log('PASS local cache: hit, expiry, invalidation, 3-way single-flight, tenant scope, outage bypass, source retry and in-flight invalidation');
})().catch(error => {console.error(error); process.exitCode=1;});
JS
```

## Learner-owned architecture exercise

Draw your own architecture on paper or in your own drawing tool. No completed diagram is supplied or generated. Acceptance checklist:

- [ ] Draw cache-aside read/miss/fill and DB-commit-then-invalidate paths yourself.
- [ ] Mark tenant/version keys, TTL, same-process single-flight and its distributed boundary.
- [ ] Annotate cache outage bypass, source failure, overload controls and the stale-read budget.

## Verification and expected evidence

Expected: PASS local cache: hit, expiry, invalidation, 3-way single-flight, tenant scope, outage bypass, source retry and in-flight invalidation. Assertions cover the injected seam only; no Redis server, distributed lock, network timeout or ElastiCache behavior is verified.

Save predictions, output and the failure/recovery reasoning in a private synthetic worksheet. Also run:

```sh
node -e 'JSON.parse(require("node:fs").readFileSync("labs/week-05-database/examples/erp-access-patterns.json")); console.log("PASS JSON")'
node scripts/check-curriculum.mjs
```

The curriculum checker is static evidence only. During staged implementation, later-week missing files can keep it red; retain the exact Day 26 next target. No local result proves AWS replication, recovery timing, production capacity, IAM or current prices.

Open [day-25.html](day-25.html). Submit incomplete answers; then complete all five, inspect score/explanations, reload to confirm answers/checklist/score restore, and reset this day only. Storage key: `aws-training-week05-day25`. Blocked or corrupt storage falls back to in-memory progress for the visit.

## Definition of done

- [ ] Complete the local exercise with expected output and explain each assertion.
- [ ] Save the day's decision/failure worksheet and learner-drawn architecture.
- [ ] Score at least 4/5, review corrections and verify day-specific persistence/reset.
- [ ] Explain optional RDS/DynamoDB/ElastiCache costs and residual-resource cleanup.
- [ ] Distinguish local reasoning/code evidence from unverified live AWS behavior.

## Key takeaways

Treat the cache as optional acceleration with a precise freshness contract and a protected source-of-truth fallback.

## Official references

- [ElastiCache overview and engines](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/WhatIs.html)
- [AWS Builders Library: caching challenges](https://aws.amazon.com/builders-library/caching-challenges-and-strategies/)
- [ElastiCache best practices](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/BestPractices.html)

Revalidate current pricing, quotas, engine/deployment capabilities, Region availability and console labels before separately authorized live work. References do not authorize deployment.

## Next lesson

[Next: Day 26 — Decoupling with SQS: Standard vs. FIFO Queues](../../week-06-messaging/day-26/day-26-notes.md) · [Week overview](../README.md)
