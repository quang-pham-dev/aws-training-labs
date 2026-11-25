# AWS Lambda Internals: Execution Environment & Lifecycle

> **AWS Training · Week 04 / Day 17** · 60 minutes · Compute and serverless
> [Week overview](../README.md) · [Previous: Day 16](../day-16/day-16-notes.md) · [Interactive exercise](day-17.html)

## Learning outcomes

- [ ] Describe Init, Invoke and Shutdown for default Lambda functions.
- [ ] Reuse safe initialization while isolating request data.
- [ ] Recover from a rejected application bootstrap.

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

For default Lambda functions, an execution environment initializes runtime/extensions and application code, invokes a handler, and may later shut down. A later invocation may reuse that environment; reuse is an optimization, not a correctness guarantee. Managed Instances and durable workflows have different models and are outside this lesson.

Put reusable clients and immutable configuration outside request-local logic. Keep tenant identity, authorization decisions and request results inside the invocation. Temporary files and memory may remain in a reused environment, but are neither durable storage nor safe places for cross-tenant state. Await required work before returning; frozen background tasks are not a completion guarantee.

The example factory models an environment. Its lazy bootstrap promise is shared across calls, cleared after failure, and recreated by a new factory. This is a teaching seam: actual Lambda Init timing, runtime freeze/thaw, process termination and extension shutdown are not emulated. Parallel calls to one local factory test promise sharing; they do not model concurrent invocations inside a default Lambda environment.

## Required local hands-on

Shared artifact: [local TypeScript handler](../examples/local-handler.ts). Run commands from repository root. Use only synthetic invoice data.

1. Run the shared smoke test; find the single cached `bootstrap` variable and all request-local values. Annotate which values may safely survive invocation reuse.
2. In a disposable local `.mjs` file, import the `.ts` example by its absolute path. Create an environment with `initialize: async () => { count++; }`, call its handler twice with `syntheticRequest()`, and record count = 1. Create another environment and observe its separate initialization.
3. Make initialization throw on attempt 1 and succeed on attempt 2. Expect 500 then 200, with no private error text in the first response. Explain why caching a rejected promise permanently would poison later requests.
4. Send `INV-LOCAL-001` with [1000,500], then `INV-LOCAL-002` with [7]. Expect totals 1500 then 7 and independent invoice IDs. Describe the leak that a global “last invoice” variable could introduce.
5. Explain why a successful local reuse test cannot guarantee AWS will reuse an environment, retain a file, or finish background work.

## Learner-owned architecture practice

Draw this yourself on paper or in your own tool; no architecture diagram is supplied.

- [ ] Draw initialization, invocation and shutdown boundaries yourself.
- [ ] Mark reusable client/configuration separately from per-request invoice/tenant data.
- [ ] Add fresh-environment and rejected-bootstrap recovery paths.

## Verification and expected evidence

Record init counts 1 for two same-factory calls, an independent count for a new factory, 500→200 for a transient init failure, and separate 1500/7 results. These checks prove local state isolation and promise behavior only.

```sh
node --experimental-strip-types --input-type=module -e 'import("./labs/week-04-lambda/examples/local-handler.ts").then(m=>m.runLocalChecks()).then(console.log)'
node scripts/check-curriculum.mjs
```

Expected smoke output: `PASS: local request contract, bootstrap reuse/retry and synthetic timing 35/5 ms; no AWS calls`. Native Node strips types; it does not type-check. With an existing TypeScript compiler, also run `tsc --noEmit --strict --target ES2022 --module nodenext labs/week-04-lambda/examples/local-handler.ts`. Install no dependencies. During staged curriculum implementation, later-week missing files can keep the overall checker red; retain the exact next-day target.

Open [day-17.html](day-17.html). Try incomplete submission; answer all five; review every explanation. Reload to confirm checklist, answers and score restore; reset only this day. Storage key: `aws-training-week04-day17`. If local-file storage is blocked or corrupt, the quiz reports an in-memory fallback. Preserve your reasoning in a private worksheet if needed.

## Definition of done

- [ ] Complete the local exercise and explain expected versus observed results.
- [ ] Draw your own architecture using this day's checklist.
- [ ] Score at least 4/5 and explain corrections.
- [ ] Explain optional EC2/Lambda/API Gateway charges and cleanup ownership.
- [ ] Separate local/static evidence from unverified AWS and Nest runtime behavior.

## Key takeaways

Treat reuse as an optimization. Request correctness must survive fresh environments and bootstrap failures.

## Official references

- [Lambda execution environment](https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html)
- [Lambda best practices](https://docs.aws.amazon.com/lambda/latest/dg/best-practices.html)

Revalidate pricing, quotas, runtime support, API capabilities, Region availability and console labels before separately authorized live work. References do not authorize deployment.

## Next lesson

[Next: Day 18 — Lambda Cold Starts, Concurrency, and Memory Tuning](../day-18/day-18-notes.md) · [Week overview](../README.md)
