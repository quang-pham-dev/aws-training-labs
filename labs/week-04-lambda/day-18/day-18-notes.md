# Lambda Cold Starts, Concurrency, and Memory Tuning

> **AWS Training · Week 04 / Day 18** · 60 minutes · Compute and serverless
> [Week overview](../README.md) · [Previous: Day 17](../day-17/day-17-notes.md) · [Interactive exercise](day-18.html)

## Learning outcomes

- [ ] Separate initialization latency from reused-request latency.
- [ ] Estimate concurrency from arrival rate and duration.
- [ ] Compare memory/duration trade-offs without claiming cloud benchmarks.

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

Cold starts add initialization work before useful request handling. Bundle size, imports, framework bootstrap and connection setup affect the work you control. Warm latency excludes some initialization, but downstream delays can still dominate. Provisioned concurrency can reduce startup exposure at additional cost; it does not fix slow business logic.

For default functions, one execution environment handles one invocation at a time. Approximate average concurrency as requests/second × average duration in seconds; bursts and tail latency need headroom. Reserved concurrency bounds/allocates function concurrency and can protect downstream systems; provisioned concurrency prepares environments and is a separate decision. Requests above available capacity can be throttled. A local Promise.all is not a quota simulator.

Memory allocation also affects available CPU. Compare measured latency, errors and GB-seconds, not memory alone. Lambda timeout caps invocation runtime; increasing it does not fix a hung dependency. Coordinate client, API integration, handler and downstream deadlines with headroom and cancellation. Local code has no Lambda timeout enforcement or real CPU/memory allocation controls.

## Required local hands-on

Shared artifact: [local TypeScript handler](../examples/local-handler.ts). Run commands from repository root. Use only synthetic invoice data.

1. Run `runLocalChecks()`: its injected clock adds 30 ms for initialization and 5 ms per calculation, so first/reused totals are exactly 35/5 ms. These are synthetic arithmetic, not measured AWS cold starts.
2. For local wall-clock exploration, construct `createLocalEnvironment({ initialize: () => new Promise(resolve => setTimeout(resolve, 30)) })`, call `.timed(syntheticRequest())` twice, and save both elapsedMs values. Repeat with ten fresh factories and ten reused calls. Sort samples and use nearest-rank p95 (ceil(0.95 × n)); do not assert exact host timer results. Explain why n=10 is too small for a production latency claim.
3. At 40 requests/s and 0.25 s average duration, calculate average concurrency = 10. If duration rises to 0.75 s, expect 30. Sketch what throttling and bounded retries would mean for an upstream client; do not generate network load.
4. Compare synthetic settings: 512 MiB at 200 ms = 0.1 GB-s; 1024 MiB at 120 ms = 0.12 GB-s. The second is faster but uses more modeled duration compute. Exclude request fees, architecture rates and free allowances; do not treat this as a current price quote.
5. Write a deadline worksheet with hypothetical client 4 s, gateway 3 s, handler 2 s, downstream 1 s plus retry overhead. Explain cancellation and ambiguous write results; label these as design choices, not AWS default/max limits.

## Learner-owned architecture practice

Draw this yourself on paper or in your own tool; no architecture diagram is supplied.

- [ ] Draw client, integration, handler and dependency deadlines.
- [ ] Mark cold initialization, reused request path and a concurrency/throttle boundary.
- [ ] Label retry/backoff owner and downstream capacity; add memory experiment evidence.

## Verification and expected evidence

Keep synthetic 35/5 ms, variable local wall-clock samples/p95, concurrency 10/30 and GB-s 0.1/0.12 in separate columns. No local timing proves Lambda cold starts, memory speed, throttling, scaling, integration deadlines or current pricing.

```sh
node --experimental-strip-types --input-type=module -e 'import("./labs/week-04-lambda/examples/local-handler.ts").then(m=>m.runLocalChecks()).then(console.log)'
node scripts/check-curriculum.mjs
```

Expected smoke output: `PASS: local request contract, bootstrap reuse/retry and synthetic timing 35/5 ms; no AWS calls`. Native Node strips types; it does not type-check. With an existing TypeScript compiler, also run `tsc --noEmit --strict --target ES2022 --module nodenext labs/week-04-lambda/examples/local-handler.ts`. Install no dependencies. During staged curriculum implementation, later-week missing files can keep the overall checker red; retain the exact next-day target.

Open [day-18.html](day-18.html). Try incomplete submission; answer all five; review every explanation. Reload to confirm checklist, answers and score restore; reset only this day. Storage key: `aws-training-week04-day18`. If local-file storage is blocked or corrupt, the quiz reports an in-memory fallback. Preserve your reasoning in a private worksheet if needed.

## Definition of done

- [ ] Complete the local exercise and explain expected versus observed results.
- [ ] Draw your own architecture using this day's checklist.
- [ ] Score at least 4/5 and explain corrections.
- [ ] Explain optional EC2/Lambda/API Gateway charges and cleanup ownership.
- [ ] Separate local/static evidence from unverified AWS and Nest runtime behavior.

## Key takeaways

Tune against latency and cost evidence together. Timeouts, concurrency controls and initialized capacity solve different problems.

## Official references

- [Lambda memory](https://docs.aws.amazon.com/lambda/latest/dg/configuration-memory.html)
- [Lambda concurrency](https://docs.aws.amazon.com/lambda/latest/dg/lambda-concurrency.html)
- [Lambda timeout](https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html)
- [Lambda pricing](https://aws.amazon.com/lambda/pricing/)

Revalidate pricing, quotas, runtime support, API capabilities, Region availability and console labels before separately authorized live work. References do not authorize deployment.

## Next lesson

[Next: Day 19 — API Gateway (HTTP vs REST API) Integration with Lambda](../day-19/day-19-notes.md) · [Week overview](../README.md)
