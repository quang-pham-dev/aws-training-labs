# VPC Flow Logs & Network Troubleshooting

> **AWS Training · Week 02 / Day 09** · 60 minutes · Networking
> [Week overview](../README.md) · [Previous: Day 08](../day-08/day-08-notes.md) · [Interactive exercise](day-09.html)

## Learning outcomes

- [ ] Read synthetic flow tuples and distinguish ACCEPT, REJECT and missing evidence.
- [ ] Investigate routing, security, DNS and application layers in a useful order.
- [ ] Define retention/cost boundaries before enabling live logging.

## 60-minute learning plan

| Time | Activity | Evidence |
|---|---|---|
| 00–15 | Concepts and boundaries | Explain the day's three outcomes |
| 15–35 | Local hands-on | Worked fixture decisions and reasons |
| 35–45 | Learner architecture | Your drawing/checklist |
| 45–55 | Verification and trade-offs | Expected versus observed worksheet |
| 55–60 | Quiz | At least 4/5; review explanations |

## Safety and cost boundary

**Required path: local-only, synthetic, zero cloud spend.** Use paper/a local editor, a browser, and optionally Python 3/Node.js for static checks. No AWS account, login, CLI calls, deployment, or network probes are required. `ap-southeast-1` and AZ labels A/B are design references only, not discovered account topology. Never enter credentials, real account IDs, or customer traffic. No live AWS resources or repository architecture diagrams are created.

**Cost warning:** live NAT gateways incur gateway-hour and data-processing charges; public IPv4 addresses and data transfer can also cost money. Live VPC Flow Logs can incur delivery/ingestion, storage, retention, and query charges. Free Tier/credits and a budget alert do not guarantee zero spend. This lesson supplies no live mutation procedure. Any separately approved live variant must first verify account/role, Region, least-privilege permissions, current pricing, budget, retention, and cleanup owner. Cleanup would include approved removal of NAT gateways, release of unused allocated public IPs, removal of flow-log subscriptions and separately managed retained destinations/data, and review of residual charges; never delete shared data blindly. Required local work needs only disposable scratch-file cleanup and this day's quiz reset.

## Focused concepts and trade-offs

VPC Flow Logs record network-flow metadata for interfaces; they are not packet captures or HTTP payload logs. A flow is associated with source/destination addresses and ports plus protocol, aggregated over a capture interval. Collection and publication are delayed and best effort; absence of a record is not proof that nothing happened.

ACCEPT indicates permitted network traffic at the logged interface, not a successful TCP handshake, healthy HTTP response, valid credentials, or database transaction. REJECT points toward network filtering or related rejection conditions but does not identify an exact SG/NACL rule number. Correlate direction, interface, timestamp, routes, policies and application evidence before naming a root cause.

Log status OK is different from NODATA (no captured traffic for the interval) and SKIPDATA (some records skipped). Not all traffic types are logged. Check configured scope, fields, delivery permissions and delay before concluding that a missing row means a security rule blocked it. No live logging is enabled in this required exercise.

## Required local hands-on

Shared artifact: [cidr-and-routing-checks.json](../examples/cidr-and-routing-checks.json). Use synthetic labels only.

Read `flowLogFields` and `flowLogs` in the JSON. These are simplified custom-format synthetic objects, not raw default AWS records: they omit account IDs, timestamps and byte counts deliberately. `protocol: 6` means TCP. A null tuple on NODATA/SKIPDATA represents unavailable evidence, not a real AWS serialized field value.

| Record | Observed tuple / status | Expected reasoning |
|---|---|---|
| flow-1 | edge 10.20.0.10:50000 → app 10.20.10.10:3000; ACCEPT / OK | Network permitted at app interface; app health unknown |
| flow-2 | app 10.20.10.10:3000 → edge 10.20.0.10:50000; REJECT / OK | Investigate missing app outbound NACL 120 in the stated fault scenario |
| flow-3 | app 10.20.10.10:50000 → data 10.20.20.10:5432; ACCEPT / OK | Does not prove database authentication or query success |
| flow-4 | No tuple; NODATA | No captured traffic in interval; check scope and timing |
| flow-5 | No tuple; SKIPDATA | Incomplete capture; do not infer a clean network |

For flow-2, the fault scenario separately states that outbound NACL 120 was removed. Record a hypothesis, supporting config evidence, least-change proposed repair (restore reviewed reply rule), and a future verification plan. The record alone cannot prove that cause.

Build a troubleshooting worksheet: (1) expected endpoint/DNS resolution and TCP listener; (2) source subnet association and destination route plus return path; (3) SG rules at both endpoints; (4) NACL first match in both directions; (5) NAT state/health for external egress only; (6) log scope/status/delivery; (7) application/TLS/auth evidence. Avoid opening all ports as a diagnostic fix. For ACCEPT with HTTP 500, prioritize application evidence while preserving network checks as needed.

Estimate logging qualitatively: capture scope × traffic volume × retention, then delivery/storage/query pricing. Assign a synthetic retention owner `network-owner@example.invalid` and a seven-day training retention assumption; this is a local design assumption, not an AWS default or compliance requirement.

## Learner-owned architecture practice

Draw this yourself on paper or in your own drawing tool; no diagram is generated for you.

- [ ] Choose which synthetic interfaces are observed and label the capture scope.
- [ ] Add a separate logging destination and delayed delivery assumption.
- [ ] Keep application evidence distinct from network metadata.
- [ ] Mark retention owner, access boundary, and residual-storage cost review.

## Verification and expected evidence

Classify all five records, preserve missing evidence, and tie flow-2 diagnosis to the supplied config fault rather than the action field alone. Record a proposed repair and expected forward/reverse evidence without executing it.

From repository root, optionally parse the artifact:

```sh
python3 -m json.tool labs/week-02-networking/examples/cidr-and-routing-checks.json
node scripts/check-curriculum.mjs
```

JSON parsing checks syntax only; compare your calculations and rule decisions to the artifact for semantic practice. The manifest checker checks repository navigation/contracts; missing later-week lessons may still be reported during staged curriculum implementation. Neither tool calls AWS.

Open [day-09.html](day-09.html), try an incomplete submission, answer all five questions, inspect explanations, reload to check saved answers/checklist/score, then reset this day only. Storage key: `aws-training-week02-day09`. Storage can be blocked for local files; the page reports when it falls back to in-memory progress. Keep a private worksheet if persistence is unavailable.

## Definition of done

- [ ] All local decisions above include reasons and expected evidence.
- [ ] Your drawing meets this day's acceptance checklist.
- [ ] Quiz score is at least 4/5; explain every corrected answer.
- [ ] Distinguish simulated evidence from unverified live connectivity, cost and availability.
- [ ] No AWS changes, credentials, live traffic probes or cloud cleanup were required.

## Key takeaways

A flow log is partial network evidence. ACCEPT is not application success, REJECT is not an exact-rule diagnosis, and missing records stay uncertain.

## Official references

- [VPC Flow Logs](https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs.html)
- [Flow log record fields](https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html)
- [Network ACLs](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html)
- [Amazon VPC pricing](https://aws.amazon.com/vpc/pricing/)

Revalidate current pricing, quotas, NAT modes, Region availability, field definitions and console labels before separately approved live use. These references explain services; they do not authorize deployment.

## Next lesson

[Next: Day 10 — Multi-AZ Tiered VPC Baseline Synthesis](../day-10/day-10-notes.md) · [Week overview](../README.md)
