# EC2 Instance Types, Key Pairs, and User Data Scripts

> **AWS Training · Week 04 / Day 16** · 60 minutes · Compute and serverless
> [Week overview](../README.md) · [Previous: Day 15](../../week-03-s3/day-15/day-15-notes.md) · [Interactive exercise](day-16.html)

## Learning outcomes

- [ ] Choose an instance family and OS/CPU architecture for a stated workload.
- [ ] Explain key-pair custody and first-boot user-data behavior.
- [ ] Compare persistent EC2 process ownership with a request-scoped handler.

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

EC2 gives control over the guest OS and a long-lived process; you own patching, capacity, health checks and shutdown. Lambda moves host management behind an invocation boundary, but runtime compatibility, dependency initialization and downstream limits remain your responsibility. Choose using workload duration, traffic shape, CPU/RAM, latency and operational requirements rather than a service slogan.

General-purpose families balance resources; compute-optimized and memory-optimized families target different bottlenecks. Burstable instances need CPU-credit reasoning under sustained load. Check AMI and native Node module architecture compatibility before choosing Arm versus x86. No instance size or price is assumed current here.

For Linux, a key pair can support SSH access: protect the private key and never commit it. A key pair is not an IAM role. Session Manager can avoid inbound SSH but requires separately configured permissions, agent and connectivity. User data commonly runs as root on initial Linux boot through cloud-init; it is not a per-request hook and does not rerun on every reboot by default. Make bootstrap idempotent and inspect cloud-init output on a real instance; do not hide secrets in startup scripts.

## Required local hands-on

Shared artifact: [local TypeScript handler](../examples/local-handler.ts). Run commands from repository root. Use only synthetic invoice data.

1. Create a decision table for three synthetic ERP workloads: a steady CPU-bound export worker, a short bursty invoice API and a memory-heavy nightly report. For each choose EC2 or Lambda, family category if EC2, architecture compatibility, scaling owner and one reason the alternative could fit.
2. Draft a user-data script as text only: interpreter, fail-fast behavior, pinned artifact verification, dedicated service user, service installation and a health check. Do not run root commands. Walk through a second execution: what prevents duplicate users/files, broken permissions and partial-install success? List the cloud-init log you would inspect in an optional live investigation.
3. Read `createLocalEnvironment` in the shared example. Call `runLocalChecks()` locally using the verification command. Explain why its initialization is an application-lifecycle model, not EC2 user data.
4. Write a key-handling worksheet: no private key in Git/user data; no inbound port 22 from everywhere; identify whether a separately designed Session Manager route would replace SSH. Do not create a key or launch an instance.

## Learner-owned architecture practice

Draw this yourself on paper or in your own tool; no architecture diagram is supplied.

- [ ] Draw your chosen compute boundary, OS/patch owner and application process.
- [ ] Label ingress, least-privilege instance role and deployment artifact trust.
- [ ] Mark first boot separately from request handling and a failed health-check recovery path.

## Verification and expected evidence

A three-row workload table has CPU/RAM/traffic reasons, an OS/architecture check and operational owner. Your unexecuted bootstrap survives a paper second-run review. Local smoke passes; no EC2 startup, SSH, IAM or cloud-init behavior has been tested.

```sh
node --experimental-strip-types --input-type=module -e 'import("./labs/week-04-lambda/examples/local-handler.ts").then(m=>m.runLocalChecks()).then(console.log)'
node scripts/check-curriculum.mjs
```

Expected smoke output: `PASS: local request contract, bootstrap reuse/retry and synthetic timing 35/5 ms; no AWS calls`. Native Node strips types; it does not type-check. With an existing TypeScript compiler, also run `tsc --noEmit --strict --target ES2022 --module nodenext labs/week-04-lambda/examples/local-handler.ts`. Install no dependencies. During staged curriculum implementation, later-week missing files can keep the overall checker red; retain the exact next-day target.

Open [day-16.html](day-16.html). Try incomplete submission; answer all five; review every explanation. Reload to confirm checklist, answers and score restore; reset only this day. Storage key: `aws-training-week04-day16`. If local-file storage is blocked or corrupt, the quiz reports an in-memory fallback. Preserve your reasoning in a private worksheet if needed.

## Definition of done

- [ ] Complete the local exercise and explain expected versus observed results.
- [ ] Draw your own architecture using this day's checklist.
- [ ] Score at least 4/5 and explain corrections.
- [ ] Explain optional EC2/Lambda/API Gateway charges and cleanup ownership.
- [ ] Separate local/static evidence from unverified AWS and Nest runtime behavior.

## Key takeaways

Compute selection includes operating responsibility. User data bootstraps machines; it neither authenticates users nor handles API requests.

## Official references

- [EC2 instance types](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html)
- [EC2 key pairs](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html)
- [Linux user data](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/user-data.html)

Revalidate pricing, quotas, runtime support, API capabilities, Region availability and console labels before separately authorized live work. References do not authorize deployment.

## Next lesson

[Next: Day 17 — AWS Lambda Internals: Execution Environment & Lifecycle](../day-17/day-17-notes.md) · [Week overview](../README.md)
