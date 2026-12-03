# Week 06 — Messaging and event-driven architecture

All five notes and standalone quizzes are available. Use synthetic invoice events to practice buffering, fanout, routing, failure recovery and idempotent processing locally. No AWS account or resources are required.

| Day | Notes | Standalone exercise |
|---|---|---|
| 26 | [Decoupling with SQS: Standard vs. FIFO Queues](day-26/day-26-notes.md) | [Day 26 quiz](day-26/day-26.html) |
| 27 | [Pub/Sub Notifications with Amazon SNS & Fanout Pattern](day-27/day-27-notes.md) | [Day 27 quiz](day-27/day-27.html) |
| 28 | [Event Routing & Choreography with Amazon EventBridge](day-28/day-28-notes.md) | [Day 28 quiz](day-28/day-28.html) |
| 29 | [Resilience: Retry Policies, Exponential Backoff & DLQs](day-29/day-29-notes.md) | [Day 29 quiz](day-29/day-29.html) |
| 30 | [NestJS Background Worker with Idempotent Message Processing](day-30/day-30-notes.md) | [Day 30 quiz](day-30/day-30.html) |

## Completion path and deliverables

Spend 60 minutes per day: concepts, local practice, learner-owned drawing, verification and quiz (target 4/5). Use an editor/browser and Node.js >=22.18; Days 26–29 alone can use Node >=18. No packages or cloud services are required. Each HTML page includes its complete local exercise and works offline with no external scripts.

Deliver a Standard/FIFO and visibility worksheet; isolated fanout/filter/backlog exercise; event-pattern and choreography contract table; bounded retry/jitter/DLQ redrive runbook; and a constructor-injected [worker](local-worker/idempotent-worker.ts) with [tests](local-worker/idempotent-worker.test.ts). Run Days 26–29 heredocs and the Day 30 synthetic producer from the notes. Draw each architecture yourself from the daily checklist; no architecture diagrams are provided.

## Managed-service versus simulation boundary

Days 26–29 are deterministic inline JavaScript models using synthetic fixtures, arrays, injected clock/jitter and assertions. They are not SQS, SNS or EventBridge emulators. They do not verify IAM/KMS, retention, network delivery, managed retries, filter propagation, redundancy or ordering under real service failures. Day 29 maxAttempts is a local handler policy, not an SQS receive-count policy.

The Day 30 seam uses NestJS-style constructor injection without framework decorators or a Nest runtime. Its in-memory store atomically records an invoice posting, fingerprint and consumer/tenant/operation key within one event-loop turn. It is process-local, unbounded and disposable: restart and independent replicas lose/share no ledger. It does not supply a durable transaction, external-side-effect atomicity or a complete invoice approval state machine. Production adapters need a transaction/unique constraint, retention contract, outbox/downstream idempotency and reconciliation, plus transport lifecycle, visibility, bounded concurrency and telemetry.

## Local verification

Run from repository root:

```sh
node --test labs/week-06-messaging/local-worker/idempotent-worker.test.ts
node --test scripts/check-curriculum.test.mjs
node scripts/check-curriculum.mjs
```

Expected worker suite: 8 pass, 0 fail (duplicate/republication, concurrent delivery, lost acknowledgement, failed commit, conflicting intent, tenant/operation scopes, malformed messages and restart limitation). Native Node strips types but does not type-check. With an existing TypeScript compiler, independently run:

```sh
tsc --noEmit --strict --target ES2022 --module nodenext labs/week-06-messaging/local-worker/idempotent-worker.ts
```

Type-checking the test file also requires existing Node declarations and `--allowImportingTsExtensions`. No installation is required by this lab; if unavailable, record that compiler check as unverified. Local model outputs are specified per day. Open all five HTML files directly: check incomplete submission, scoring/explanations, reload restoration, edit invalidation and reset isolation. Keys are exactly `aws-training-week06-day26` through `aws-training-week06-day30`; blocked/unreadable storage falls back to visit-only memory.

During staged curriculum implementation the overall checker may still report later missing days. Preserve the exact Day 30 → Day 31 target rather than changing the manifest. Local success is not cloud or production-readiness evidence.

## Safety, cost and cleanup

**Required path: local-only, synthetic, zero cloud spend.** Use an editor, browser and Node.js >=22.18 for native TypeScript execution (Node >=18 suffices for Days 26–29). No dependency installation, AWS account, credentials, SDK, database server or cloud resources are required. Run commands from repository root. `ap-southeast-1` is a design reference only. Keep fixtures and worksheets synthetic. Architecture drawings are learner-owned.

**Optional live SQS/SNS/EventBridge work is potentially billable and outside this procedure.** Before separately authorized work, verify account/role identity, Region, least-privilege permissions, current service/target availability, pricing, quotas, budget, expiry and cleanup owner. SQS requests, SNS publications/deliveries, EventBridge events/targets, KMS, logs, transfer and optional networking can incur charges. Credits and budget alerts are not spend caps. No live commands are supplied or required.

**Cleanup boundary:** reset only this day's quiz and discard your own scratch files; all local models are in-memory. For separately authorized live work, stop producers first, disable dedicated rules/subscriptions, drain or retain evidence as agreed, then remove only dedicated lab topics, subscriptions, queues/DLQs and event buses/rules/targets. Review archives/replays, logs, retained messages, keys and network dependencies separately for residual billing/retention. Preserve shared resources and business data; verify inventory and residual charges. This lesson executes no cleanup operation.

## Navigation

[Previous: Day 25 — ElastiCache](../week-05-database/day-25/day-25-notes.md) · [Curriculum roadmap](../../docs/README.md) · [Next: Day 31 — Structured logging](../week-07-observability/day-31/day-31-notes.md).
