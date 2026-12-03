# Week 04 — Compute and serverless

All five lessons and standalone quizzes are available. Compare EC2 responsibility with Lambda execution and build a local synthetic invoice-total TypeScript boundary. No account or deployment is required.

| Day | Notes | Standalone exercise |
|---|---|---|
| 16 | [EC2 Instance Types, Key Pairs, and User Data Scripts](day-16/day-16-notes.md) | [Day 16 quiz](day-16/day-16.html) |
| 17 | [AWS Lambda Internals: Execution Environment & Lifecycle](day-17/day-17-notes.md) | [Day 17 quiz](day-17/day-17.html) |
| 18 | [Lambda Cold Starts, Concurrency, and Memory Tuning](day-18/day-18-notes.md) | [Day 18 quiz](day-18/day-18.html) |
| 19 | [API Gateway (HTTP vs REST API) Integration with Lambda](day-19/day-19-notes.md) | [Day 19 quiz](day-19/day-19.html) |
| 20 | [Serverless NestJS / TypeScript Microservice](day-20/day-20-notes.md) | [Day 20 quiz](day-20/day-20.html) |

## Completion path and deliverable

Spend 60 minutes per day on concepts, local practice, your own drawing, verification and a quiz (target 4/5). Use a browser/editor and Node.js >=22.18 for the code. An existing TypeScript compiler can check types; no toolchain or dependencies are installed.

Deliver an EC2/Lambda workload and bootstrap worksheet; lifecycle/reuse/failure evidence; synthetic and host timing samples with concurrency/memory calculations; an HTTP/REST capability and event-contract table; and a TypeScript/NestJS production-gap checklist. Each day provides acceptance criteria for your own architecture drawing. No architecture diagram is supplied.

[Local handler](examples/local-handler.ts) supplies a dependency-free HTTP API v2 subset, synthetic invoice calculation, injected initialization/domain boundary, cached bootstrap with failure recovery, timed requests and `runLocalChecks()`. The provider-shaped export can be registered in an existing Nest module; this is not an installed/booted Nest app or HTTP server. It has no AWS calls, real auth, durable state, writes or payment behavior. Training input limits are not AWS quotas.

## Local verification

Run from repository root:

```sh
node --experimental-strip-types --input-type=module -e 'import("./labs/week-04-lambda/examples/local-handler.ts").then(m=>m.runLocalChecks()).then(console.log)'
node scripts/check-curriculum.mjs
```

Expected smoke output: `PASS: local request contract, bootstrap reuse/retry and synthetic timing 35/5 ms; no AWS calls`. Native Node strips types; it does not type-check. With an existing TypeScript compiler, also run `tsc --noEmit --strict --target ES2022 --module nodenext labs/week-04-lambda/examples/local-handler.ts`. Install no dependencies. During staged curriculum implementation, later-week missing files can keep the overall checker red; retain the exact next-day target.

For local request tests, import `createLocalEnvironment` and `syntheticRequest` in a disposable `.mjs` file using the example's absolute path. Call `await createLocalEnvironment().handler(syntheticRequest())` and parse the string response body: status 200 and totalCents 1500. Days 17–20 cover reused/fresh initialization, error paths, timing and independent invoice results. Local `.timed()` uses a monotonic host clock by default; the smoke injects a deterministic 30+5 ms clock. Neither measures Lambda cold starts or real allocated memory. No local check proves cloud deployment or production readiness.

## Safety, cost and cleanup

**Required path: local-only, synthetic, zero cloud spend.** No AWS account, credentials, SDK, login, dependency installation or live resources are required. Use an editor, browser and Node.js >=22.18 for the TypeScript exercises. `ap-southeast-1` is a design reference only. Do not enter secrets, real account IDs or customer data. Architecture drawings are learner-owned.

**Optional live EC2/Lambda/API Gateway work is potentially billable and outside the required procedure.** EC2 compute, EBS volumes/snapshots, public IPv4, transfer and any load balancer/NAT can incur charges. Lambda requests, duration, provisioned concurrency and logs can incur charges; API Gateway requests, transfer and optional REST caching have separate costs. Credits/free allowances and budget alerts do not guarantee zero spend. Before separately authorized live work, verify account/role identity, Region, least-privilege permissions, current service/runtime availability, quotas, pricing, budget, expiry and cleanup owner. Never put private keys or credentials in user data or notes.

**Cleanup boundary:** local work needs only quiz reset and removal of your disposable scratch files. For any separately authorized live variant, stop traffic/event sources and provisioned concurrency; remove only dedicated API stages/routes/integrations/custom-domain mappings and Lambda versions/aliases/functions after dependency review. Terminate only approved lab instances; stopping EC2 does not remove EBS or IPv4 charges. Review retained volumes, snapshots, addresses, log groups and dedicated IAM resources individually; preserve shared data/roles and verify residual billing. No cleanup command is executed by this lesson.

## Navigation

[Previous: Day 15 — S3 replication](../week-03-s3/day-15/day-15-notes.md) · [Curriculum roadmap](../../docs/README.md) · [Next week: Day 21 — RDS](../week-05-database/day-21/day-21-notes.md) (planned).
