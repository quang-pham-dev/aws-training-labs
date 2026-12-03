# Week 05 — Relational, NoSQL and caching

All five notes and standalone quizzes are available. Compare availability, recovery, access-pattern design and optional caching using synthetic ERP data. No account or live database is required.

| Day | Notes | Standalone exercise |
|---|---|---|
| 21 | [RDS Multi-AZ vs. Read Replicas](day-21/day-21-notes.md) | [Day 21 quiz](day-21/day-21.html) |
| 22 | [RDS Automated Backups, Snapshots & Point-in-Time Recovery (PITR)](day-22/day-22-notes.md) | [Day 22 quiz](day-22/day-22.html) |
| 23 | [DynamoDB Core Concepts: Partition Keys, Sort Keys & Indexes (GSI/LSI)](day-23/day-23-notes.md) | [Day 23 quiz](day-23/day-23.html) |
| 24 | [DynamoDB Single-Table Design for High-Throughput Workloads](day-24/day-24-notes.md) | [Day 24 quiz](day-24/day-24.html) |
| 25 | [Database Caching with Amazon ElastiCache (Redis)](day-25/day-25-notes.md) | [Day 25 quiz](day-25/day-25.html) |

## Completion path and deliverables

Spend 60 minutes per day: concepts, local practice, learner-owned drawing, verification and quiz (target 4/5). Use a browser/editor and Node.js >=18. Commands use built-ins only; install no dependencies or database servers.

Deliver a writer/replica routing and failure worksheet; snapshot/log replay with recovery/cutover reasoning; a key/index access-pattern table; conditional-write and capacity calculations; and a local cache seam exercising hits, expiry, invalidation, concurrent misses and failure fallback. Each day names acceptance criteria for a drawing you create yourself. No architecture diagram is supplied.

[ERP access patterns](examples/erp-access-patterns.json) contains plain synthetic relational rows, recovery timestamps/transactions, DynamoDB application items/index choices, capacity assumptions and cache settings. These represent separate teaching stages; they are not synchronized systems, AWS wire-format input or deployable schemas. Inline Node.js exercises are fully included in the notes and standalone pages. The cache seam uses an injected Map, clock and database loader; it is not Redis or distributed coordination.

## Local verification

Run each day's `node` heredoc from repository root. Every exercise has assertions and expected output. Parse the shared JSON and run the static curriculum checker:

```sh
node -e 'JSON.parse(require("node:fs").readFileSync("labs/week-05-database/examples/erp-access-patterns.json")); console.log("PASS JSON")'
node scripts/check-curriculum.mjs
```

Expected local evidence: Day 21 versions 2/1 and correct read routing; Day 22 restore 1500/APPROVED with 2 lines and unchanged snapshot; Day 23 three detail items and one OPEN demo-a invoice; Day 24 40 strong/20 eventual RCUs and 20 base/10 index WCUs, conditional-conflict rejection; Day 25 PASS for cache state and failure paths. These calculations use declared assumptions, not live measurements. There is no TypeScript artifact requiring a compiler in this week.

Open the five HTML files directly in a browser. Check incomplete submission, scoring/explanations, progress persistence across reload and reset isolation with keys `aws-training-week05-day21` through `aws-training-week05-day25`. Storage failure falls back to visit-only memory. During staged implementation the overall checker may still report later-week missing files; preserve Day 25's exact link to Day 26.

## Safety, cost and cleanup

**Required path: local-only, synthetic, zero cloud spend.** Use an editor, browser and Node.js >=18; no packages, database server, Docker, AWS account, credentials, SDK or live resources are needed. Run commands from repository root. `ap-southeast-1` is a design reference only. Keep worksheets synthetic and private. Architecture drawings are learner-owned.

**Optional live RDS/DynamoDB/ElastiCache work is potentially billable and outside this procedure.** Before separately authorized live work, verify account/role identity, Region, least-privilege permissions, current engine/service availability, pricing, quotas, budget, lab expiry and cleanup owner. Credits, free allowances and budget alerts are not spend caps. RDS instances, Multi-AZ/read replicas, storage/IOPS, retained snapshots/backups and transfer can cost money; restores create additional billable instances. DynamoDB requests/provisioned capacity, indexes, storage, backups/PITR and optional global tables incur costs. ElastiCache nodes or serverless capacity, snapshots and transfer can incur costs; NAT, logs and monitoring may add charges. No live commands are required or supplied.

**Cleanup boundary:** local work needs only quiz reset and disposal of your own scratch files. For separately authorized live work, stop lab traffic and review dependencies; remove only dedicated lab RDS instances including restored copies/read replicas, DynamoDB tables and ElastiCache caches/replication groups. Review final/manual snapshots, retained automated backups, DynamoDB backups/exports, cache snapshots, logs and dedicated network resources separately for retention and residual billing. Stopping RDS is not permanent cleanup and storage can still be charged. Preserve shared data, networks, keys and backups; retain any required recovery evidence before approved deletion. Verify the resource inventory and residual charges. This lesson executes no cleanup operation.

## Navigation

[Previous: Day 20 — Serverless microservice](../week-04-lambda/day-20/day-20-notes.md) · [Curriculum roadmap](../../docs/README.md) · [Next: Day 26 — SQS](../week-06-messaging/day-26/day-26-notes.md).
