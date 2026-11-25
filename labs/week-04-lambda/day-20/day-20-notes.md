# Serverless NestJS / TypeScript Microservice

> **AWS Training · Week 04 / Day 20** · 60 minutes · Compute and serverless
> [Week overview](../README.md) · [Previous: Day 19](../day-19/day-19-notes.md) · [Interactive exercise](day-20.html)

## Learning outcomes

- [ ] Separate event adapter, domain service and dependency ports.
- [ ] Design cached Nest bootstrap without leaking request state.
- [ ] Exercise success/failure contracts and document deployment gaps.

## 60-minute learning plan

| Time | Activity | Evidence |
|---|---|---|
| 00–15 | Concepts | Explain the three outcomes |
| 15–35 | Local hands-on | Request/decision/timing worksheet |
| 35–45 | Learner drawing | Your acceptance checklist |
| 45–55 | Verification | Expected versus observed results |
| 55–60 | Quiz | At least 4/5 with explanations |

## Safety and cost boundary

**Required path: local-only, synthetic, zero cloud spend.** No AWS account, credentials, SDK, login, dependency installation or live resources are required. Use an editor, browser and Node.js >=22.18 for the TypeScript exercises. `ap-southeast-1` is a design reference only. Do not enter secrets, real account IDs or customer data. Architecture drawings are learner-owned.

**Optional live EC2/Lambda/API Gateway work is potentially billable and outside the required procedure.** EC2 compute, EBS volumes/snapshots, public IPv4, transfer and any load balancer/NAT can incur charges. Lambda requests, duration, provisioned concurrency and logs can incur charges; API Gateway requests, transfer and optional REST caching have separate costs. Credits/free allowances and budget alerts do not guarantee zero spend. Before separately authorized live work, verify account/role identity, Region, least-privilege permissions, current service/runtime availability, quotas, pricing, budget, expiry and cleanup owner. Never put private keys or credentials in user data or notes.

**Cleanup boundary:** local work needs only quiz reset and removal of your disposable scratch files. For any separately authorized live variant, stop traffic/event sources and provisioned concurrency; remove only dedicated API stages/routes/integrations/custom-domain mappings and Lambda versions/aliases/functions after dependency review. Terminate only approved lab instances; stopping EC2 does not remove EBS or IPv4 charges. Review retained volumes, snapshots, addresses, log groups and dedicated IAM resources individually; preserve shared data/roles and verify residual billing. No cleanup command is executed by this lesson.

## Focused concepts and trade-offs

The microservice boundary is a synthetic invoice-total operation: validate a transport request, calculate integer cents, and serialize a result. It owns neither durable invoices nor payments. Integer-safe validation rejects negative/fractional/overflow values and limits work to 100 amounts. `calculate` and `initialize` are injected seams, enabling local tests without AWS or a Nest installation.

In an existing Nest application, register factory providers in the appropriate module and inject domain dependencies. A serverless HTTP adapter must bootstrap and initialize the app, map the selected event format to the HTTP framework, and return its response. An application context alone does not expose HTTP routing. Cache only application initialization per environment; keep request/tenant context scoped. The example's `localHandlerProvider` is a plain provider-shaped object, not a booted Nest container. Its handler does manual validation; Nest pipes, guards, decorators and interceptors do not execute here.

Nest bootstrap/import cost can affect cold latency. A small plain handler can reduce initialization overhead but gives up framework conventions; choose from measured needs and shared contracts. Repeated client requests are distinct invocations. A pure total is safe to repeat; adding writes requires durable idempotency/authorization and reconciliation for lost responses. Neither module globals nor a cached app promise provide durable deduplication.

## Required local hands-on

Shared artifact: [local TypeScript handler](../examples/local-handler.ts). Run commands from repository root. Use only synthetic invoice data.

1. Run the shared checks and read the full example. Mark adapter validation, `calculate` domain boundary, `initialize` application boundary and serialized response. List missing production wiring explicitly.
2. Send [1000,500] → 1500, then a new invoice [7] → 7. Send negative, fractional, empty and unsafe-total arrays → 400. Inject `calculate: async () => { throw Error("synthetic private detail"); }`: expect a sanitized 500 with no private detail. No tenant authentication is simulated.
3. Call the same environment twice; then call a fresh factory. Use an init counter to distinguish reuse from independent initialization. Send two parallel local calls to test a shared bootstrap promise only; do not claim a Lambda environment concurrency test.
4. For an existing Nest app, write a registration plan in your private worksheet: provider token, dependency tokens/injection order, module ownership, HTTP adapter, cached initialization, request-scoped auth, validation and error mapper. Do not install or deploy a framework here. Explain why createApplicationContext alone would not prove HTTP integration.
5. Draft a production-gap checklist: authenticated tenant context, durable idempotency if writes are added, database connection limits, bounded downstream timeouts, correlation IDs/redacted logs, runtime packaging, graceful failure and integration tests. Add a cost/cleanup owner and the evidence needed before any optional deployment.

## Learner-owned architecture practice

Draw this yourself on paper or in your own tool; no architecture diagram is supplied.

- [ ] Draw adapter, invoice service, injected dependency and Nest module ownership yourself.
- [ ] Separate shared application bootstrap from request-scoped auth/data.
- [ ] Mark durable idempotency as future write infrastructure and label untested cloud boundaries.

## Verification and expected evidence

Save success 1500/7, invalid-input 400, sanitized dependency failure 500, and initialization counts. Compiler/smoke results validate plain TypeScript only; there is no running Nest app, HTTP server, deployment, database, payment or durable idempotency evidence.

```sh
node --experimental-strip-types --input-type=module -e 'import("./labs/week-04-lambda/examples/local-handler.ts").then(m=>m.runLocalChecks()).then(console.log)'
node scripts/check-curriculum.mjs
```

Expected smoke output: `PASS: local request contract, bootstrap reuse/retry and synthetic timing 35/5 ms; no AWS calls`. Native Node strips types; it does not type-check. With an existing TypeScript compiler, also run `tsc --noEmit --strict --target ES2022 --module nodenext labs/week-04-lambda/examples/local-handler.ts`. Install no dependencies. During staged curriculum implementation, later-week missing files can keep the overall checker red; retain the exact next-day target.

Open [day-20.html](day-20.html). Try incomplete submission; answer all five; review every explanation. Reload to confirm checklist, answers and score restore; reset only this day. Storage key: `aws-training-week04-day20`. If local-file storage is blocked or corrupt, the quiz reports an in-memory fallback. Preserve your reasoning in a private worksheet if needed.

## Definition of done

- [ ] Complete the local exercise and explain expected versus observed results.
- [ ] Draw your own architecture using this day's checklist.
- [ ] Score at least 4/5 and explain corrections.
- [ ] Explain optional EC2/Lambda/API Gateway charges and cleanup ownership.
- [ ] Separate local/static evidence from unverified AWS and Nest runtime behavior.

## Key takeaways

A portable service contract makes local testing useful. Framework provider shape and cached initialization still need real runtime integration evidence.

## Official references

- [NestJS serverless FAQ](https://docs.nestjs.com/faq/serverless)
- [NestJS factory providers](https://docs.nestjs.com/fundamentals/custom-providers)
- [Lambda TypeScript handlers](https://docs.aws.amazon.com/lambda/latest/dg/typescript-handler.html)
- [Lambda best practices](https://docs.aws.amazon.com/lambda/latest/dg/best-practices.html)

Revalidate pricing, quotas, runtime support, API capabilities, Region availability and console labels before separately authorized live work. References do not authorize deployment.

## Next lesson

[Next: Day 21 — RDS Multi-AZ vs. Read Replicas](../../week-05-database/day-21/day-21-notes.md) (planned) · [Week overview](../README.md)
