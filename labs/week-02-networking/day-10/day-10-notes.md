# Multi-AZ Tiered VPC Baseline Synthesis

> **AWS Training · Week 02 / Day 10** · 60 minutes · Networking
> [Week overview](../README.md) · [Previous: Day 09](../day-09/day-09-notes.md) · [Interactive exercise](day-10.html)

## Learning outcomes

- [ ] Synthesize addressing, routes, controls and evidence into a tiered VPC review.
- [ ] Distinguish network redundancy from app/data failover readiness.
- [ ] Defend a cost-aware failure-isolation decision using the local fixtures.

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

The week deliverable is your own Multi-AZ network baseline proposal for a fictional ERP. It is a design and local reasoning exercise, not deployed infrastructure or production approval. Keep edge, application and data responsibilities separate: an internet-facing ALB concept in public A/B, Next.js/NestJS service concepts in private app A/B, and an RDS PostgreSQL Multi-AZ concept using isolated data A/B.

Two subnets do not automatically duplicate an app, register healthy ALB targets, or fail over a database. A DB subnet group supplies eligible subnets; actual Multi-AZ configuration, failover time, DNS behavior, connection retries and tested recovery remain separate requirements. An ALB concept needs target health checks and capacity in surviving AZs; a route table cannot prove those.

Keep the deliberate zonal NAT assumption: app A/B use same-AZ nat-a/nat-b for external IPv4 egress. A shared zonal NAT reduces fixed cost but couples both AZs to its location. Service endpoints may reduce some NAT-bound traffic where appropriate, but have service-specific routing, policy, DNS and pricing implications and are not implemented here. Data has no internet default route; its allowed app access still uses the local VPC route and security controls.

## Required local hands-on

Shared artifact: [cidr-and-routing-checks.json](../examples/cidr-and-routing-checks.json). Use synthetic labels only.

Assemble a local review packet from Days 06–09; keep the supplied JSON unchanged as a comparison fixture.

| Tier | AZ A | AZ B | IPv4 capacity per subnet |
|---|---|---|---|
| Public edge | 10.20.0.0/24 | 10.20.1.0/24 | 256 total, 251 AWS-assignable |
| Private app | 10.20.10.0/24 | 10.20.11.0/24 | 256 total, 251 AWS-assignable |
| Isolated data | 10.20.20.0/24 | 10.20.21.0/24 | 256 total, 251 AWS-assignable |

| Associated subnets | Destination | Target (synthetic label) |
|---|---|---|
| All six | 10.20.0.0/16 | local |
| Public A/B | 0.0.0.0/0 | igw-training |
| App A | 0.0.0.0/0 | nat-a |
| App B | 0.0.0.0/0 | nat-b |
| Data A/B | No default route | None |

Include your CIDR worksheet, all route associations, the SG/NACL rule tables, the flow-log diagnosis worksheet, and your own drawing. State the intended client HTTPS → edge, edge → app:3000, app → data:5432 request sequence in prose; do not confuse database isolation with absence of VPC-local connectivity.

Complete this failure table using `failureChecks`:

| Paper fault | Expected boundary / evidence gap |
|---|---|
| nat-a unavailable | App A external egress lost; app B can retain nat-b egress; internal local routes unchanged |
| Entire AZ A unavailable | Only B resources may serve; healthy targets, app capacity and database failover are unverified |
| App A outbound NACL 120 removed | Edge reply path fails at app boundary despite stateful SG |
| Data A/B no default route | External destinations unreachable by routing; intended app DB access can still work |
| Logs show ACCEPT but requests return 500 | Network allowance alone cannot explain application failure; collect app evidence |

Defend two alternatives: two zonal NATs versus one shared zonal NAT; limited-scope seven-day training flow logs versus broad long-retention logs. Compare failure dependency, troubleshooting value, recurring charges and cleanup. Use qualitative cost drivers; current prices must be revalidated before any live proposal.

## Learner-owned architecture practice

Draw this yourself on paper or in your own drawing tool; no diagram is generated for you.

- [ ] Draw the VPC, two AZs and all six CIDRs yourself; no authored diagram is supplied.
- [ ] Place conceptual ALB, app replicas and database subnet group/Multi-AZ intent in correct tiers.
- [ ] Show IGW/default/local paths and both zonal NAT dependencies.
- [ ] Label initiated ports, SG references and NACL reply assumptions.
- [ ] Mark log scope, synthetic retention and ownership.
- [ ] Annotate AZ A loss, surviving-AZ prerequisites, unknown recovery timing and cost trade-offs.

## Verification and expected evidence

Review all six subnet rows, five route checks, four SG checks, four NACL packet checks, five flow records and five failure scenarios. Have your own drawing checked against the acceptance list. A green quiz or fixture check cannot prove failover, connectivity, current cost or production readiness.

From repository root, optionally parse the artifact:

```sh
python3 -m json.tool labs/week-02-networking/examples/cidr-and-routing-checks.json
node scripts/check-curriculum.mjs
```

JSON parsing checks syntax only; compare your calculations and rule decisions to the artifact for semantic practice. The manifest checker checks repository navigation/contracts; missing later-week lessons may still be reported during staged curriculum implementation. Neither tool calls AWS.

Open [day-10.html](day-10.html), try an incomplete submission, answer all five questions, inspect explanations, reload to check saved answers/checklist/score, then reset this day only. Storage key: `aws-training-week02-day10`. Storage can be blocked for local files; the page reports when it falls back to in-memory progress. Keep a private worksheet if persistence is unavailable.

## Definition of done

- [ ] All local decisions above include reasons and expected evidence.
- [ ] Your drawing meets this day's acceptance checklist.
- [ ] Quiz score is at least 4/5; explain every corrected answer.
- [ ] Distinguish simulated evidence from unverified live connectivity, cost and availability.
- [ ] No AWS changes, credentials, live traffic probes or cloud cleanup were required.

## Key takeaways

A Multi-AZ baseline is a collection of explicit dependencies. Defend routing, security, cost and failure assumptions separately from app/data availability claims.

## Official references

- [Subnet CIDR blocks](https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html)
- [Route priority](https://docs.aws.amazon.com/vpc/latest/userguide/route-tables-priority.html)
- [Security groups](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html)
- [Network ACLs](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html)
- [Zonal NAT gateway basics](https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-basics.html)
- [VPC Flow Logs](https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs.html)
- [Amazon VPC pricing](https://aws.amazon.com/vpc/pricing/)

Revalidate current pricing, quotas, NAT modes, Region availability, field definitions and console labels before separately approved live use. These references explain services; they do not authorize deployment.

## Next lesson

[Next: Day 11 — Amazon S3 Storage Classes & Lifecycle Transitions (planned)](../../week-03-s3/day-11/day-11-notes.md) · [Week overview](../README.md)
