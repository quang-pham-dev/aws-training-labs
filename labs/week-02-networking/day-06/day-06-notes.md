# VPC Fundamentals & CIDR Subnetting Calculations

> **AWS Training · Week 02 / Day 06** · 60 minutes · Networking
> [Week overview](../README.md) · [Previous: Day 05](../../week-01-fundamentals/day-05/day-05-notes.md) · [Interactive exercise](day-06.html)

## Learning outcomes

- [ ] Calculate IPv4 boundaries and AWS-assignable capacity.
- [ ] Reject overlapping or noncanonical allocations before design approval.
- [ ] Place three tiers in two AZs without confusing a subnet with an AZ.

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

A VPC is a regional network boundary; each subnet belongs to exactly one Availability Zone. CIDR is an address range, not an access-control rule. A smaller prefix number means a larger block. This exercise uses ordinary AWS IPv4 subnets, not BYOIP or IPv6.

For prefix `/p`, total addresses = `2^(32-p)`; ordinary AWS IPv4 subnet capacity = total minus five reserved addresses (first four and last). A `/24` has 256 total and 251 assignable; a `/26` has 64 and 59. Reserved does not mean broadcast traffic is supported. Capacity must allow service interfaces and growth, not just today's app replicas.

The VPC `10.20.0.0/16` spans `10.20.0.0`–`10.20.255.255`. Subnets must be canonical, inside the VPC and non-overlapping. Splitting a `/24` into `/26`s yields starts at 0, 64, 128, 192. `10.20.10.64/26` spans .64–.127 and has usable .68–.126. `10.20.10.65/26` has host bits set; normalize to .64/26 rather than pretending it is a new subnet. AWS APIs can canonicalize input, but the local design rejects ambiguous allocations before submission.

A public subnet is defined by routing, not its name or CIDR. Keeping the app private and data isolated will require route and security decisions on later days.

## Required local hands-on

Shared artifact: [cidr-and-routing-checks.json](../examples/cidr-and-routing-checks.json). Use synthetic labels only.

Create a private scratch worksheet for fictional ERP `training-erp`. Start with VPC `10.20.0.0/16` and reserve these six non-overlapping blocks:

| Tier | AZ A | AZ B | IPv4 capacity per subnet |
|---|---|---|---|
| Public edge | 10.20.0.0/24 | 10.20.1.0/24 | 256 total, 251 AWS-assignable |
| Private app | 10.20.10.0/24 | 10.20.11.0/24 | 256 total, 251 AWS-assignable |
| Isolated data | 10.20.20.0/24 | 10.20.21.0/24 | 256 total, 251 AWS-assignable |

1. Write first/last address and assignable range for each block. Public A should be .0–.255 with .4–.254 assignable; apply the same last-octet pattern to the others.
2. Calculate the four `/26` blocks inside `10.20.10.0/24`. Record 59 assignable addresses each; `.64/26` ends at `.127`, not `.128`.
3. Reject candidate `10.20.10.128/25`: it overlaps app A's `/24`. Reject `10.21.0.0/24`: outside the VPC. Reject noncanonical `10.20.10.65/26` as written.
4. Read `subnets` and `cidrChecks` in the JSON artifact, then compare your calculations. Do not allocate the `/26` challenge blocks alongside their containing `/24` in a live VPC.

Optional local arithmetic check from repository root (standard-library Python 3):

```sh
python3 - <<'PYCODE'
import ipaddress
n = ipaddress.ip_network('10.20.10.64/26')
print(n.network_address, n.broadcast_address, n.num_addresses - 5)
PYCODE
```

Expected: `10.20.10.64 10.20.10.127 59`. This arithmetic does not discover real free IPs.

## Learner-owned architecture practice

Draw this yourself on paper or in your own drawing tool; no diagram is generated for you.

- [ ] Mark the VPC CIDR and two AZ boundaries.
- [ ] Place one public, one app, and one data subnet in each AZ.
- [ ] Label all six non-overlapping CIDRs and capacity headroom.
- [ ] Leave route/security choices as explicit pending decisions.

## Verification and expected evidence

Six contained, disjoint `/24`s; four correctly aligned `/26` challenge ranges; three rejected candidates with reasons. Explain why 251 addresses is theoretical subnet capacity, not a promise that a service can use all of them.

From repository root, optionally parse the artifact:

```sh
python3 -m json.tool labs/week-02-networking/examples/cidr-and-routing-checks.json
node scripts/check-curriculum.mjs
```

JSON parsing checks syntax only; compare your calculations and rule decisions to the artifact for semantic practice. The manifest checker checks repository navigation/contracts; missing later-week lessons may still be reported during staged curriculum implementation. Neither tool calls AWS.

Open [day-06.html](day-06.html), try an incomplete submission, answer all five questions, inspect explanations, reload to check saved answers/checklist/score, then reset this day only. Storage key: `aws-training-week02-day06`. Storage can be blocked for local files; the page reports when it falls back to in-memory progress. Keep a private worksheet if persistence is unavailable.

## Definition of done

- [ ] All local decisions above include reasons and expected evidence.
- [ ] Your drawing meets this day's acceptance checklist.
- [ ] Quiz score is at least 4/5; explain every corrected answer.
- [ ] Distinguish simulated evidence from unverified live connectivity, cost and availability.
- [ ] No AWS changes, credentials, live traffic probes or cloud cleanup were required.

## Key takeaways

CIDR math prevents overlap and exhaustion. Subnets belong to one AZ; naming a subnet public does not provide internet connectivity.

## Official references

- [Subnet CIDR blocks](https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html)
- [Route priority](https://docs.aws.amazon.com/vpc/latest/userguide/route-tables-priority.html)

Revalidate current pricing, quotas, NAT modes, Region availability, field definitions and console labels before separately approved live use. These references explain services; they do not authorize deployment.

## Next lesson

[Next: Day 07 — Routing Tables, Internet Gateway & NAT Gateways](../day-07/day-07-notes.md) · [Week overview](../README.md)
