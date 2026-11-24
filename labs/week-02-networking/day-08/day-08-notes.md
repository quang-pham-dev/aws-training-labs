# Deep Dive into Security Groups vs. Network ACLs

> **AWS Training · Week 02 / Day 08** · 60 minutes · Networking
> [Week overview](../README.md) · [Previous: Day 07](../day-07/day-07-notes.md) · [Interactive exercise](day-08.html)

## Learning outcomes

- [ ] Compare stateful SG allow rules with stateless ordered NACL rules.
- [ ] Evaluate both endpoints and both packet directions.
- [ ] Design narrow tier permissions without a public database.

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

Security groups (SGs) attach to resources/network interfaces and use allow rules. Rules across attached SGs combine; they do not provide explicit deny rules or a first-match numbered order. SG connection tracking allows response traffic for allowed flows without a separate reverse rule, subject to AWS tracking behavior. It does not authorize a new unsolicited connection.

Network ACLs apply at subnet boundaries and are stateless. Inbound and outbound lists are separate; evaluate lowest rule number first and stop at the first match, including explicit deny. A custom NACL starts without allow rules; unmatched traffic hits the final deny. Same-subnet traffic is not filtered by a NACL as it is routed inside that subnet.

A service's destination port and a client's ephemeral reply port differ. This exercise fixes TCP client source port 50000; real ephemeral ranges depend on the operating system/service and must be verified. A missing reverse NACL allow can break a connection even when the forward direction is allowed. Neither SG nor NACL creates a missing route, performs IAM authorization, or fixes a closed application listener.

## Required local hands-on

Shared artifact: [cidr-and-routing-checks.json](../examples/cidr-and-routing-checks.json). Use synthetic labels only.

Work from `securityGroups`, `appNacl`, and `securityChecks` in the artifact. The SG labels are synthetic references in the same VPC, not AWS IDs. Only intended initiated flows are listed; replies use SG state.

| SG | Inbound allow | Outbound allow |
|---|---|---|
| sg-edge | TCP 443 from 0.0.0.0/0 | TCP 3000 to sg-app |
| sg-app | TCP 3000 from sg-edge | TCP 5432 to sg-data; TCP 443 to 0.0.0.0/0 |
| sg-data | TCP 5432 from sg-app | No new initiated flows |

Evaluate: edge to app:3000 allowed by both SGs; app to data:5432 allowed; edge to data:5432 denied; internet to app:3000 denied. These are SG-only verdicts; app HTTPS egress also needs DNS, route/NAT, NACL and destination availability.

Evaluate the **app-subnet boundary only** with this NACL. The peer subnets' NACLs are assumed permissive for this isolated table exercise; a full design must inspect those too.

| Direction | Rule | Peer CIDR | TCP destination port | Action |
|---|---|---|---|---|
| In | 100 | 10.20.0.0/23 (public A/B) | 3000 | ALLOW |
| In | 110 | 0.0.0.0/0 | 1024–65535 | ALLOW |
| Out | 100 | 10.20.20.0/23 (data A/B) | 5432 | ALLOW |
| Out | 110 | 0.0.0.0/0 | 443 | ALLOW |
| Out | 120 | 10.20.0.0/23 | 1024–65535 | ALLOW |
| Both | * | any | any | DENY |

Trace edge:50000 to app:3000 and app:3000 to edge:50000 (in 100, out 120). Trace app:50000 to data:5432 and reply data:5432 to app:50000 (out 100, in 110). Delete out 120 **on paper**: app's reply to edge falls to deny. Add an inbound deny numbered 90 for edge:3000: it wins before allow 100. Inbound ephemeral allow 110 is intentionally broad for the teaching fixture; justify narrowing it to actual peer ranges in your own design rather than calling it production-ready.

## Learner-owned architecture practice

Draw this yourself on paper or in your own drawing tool; no diagram is generated for you.

- [ ] Mark ENI/resource SG placement and subnet NACL placement.
- [ ] Label each intended initiated flow and its TCP service port.
- [ ] Label ephemeral reply port 50000 and the reverse NACL rule.
- [ ] Mark denied edge-to-data access and peer-NACL assumptions.

## Verification and expected evidence

Four SG verdicts and four boundary packet decisions match the artifact. Removing outbound 120 breaks app-to-edge replies; lower-number deny 90 wins. Explain why return SG state cannot bypass a NACL deny.

From repository root, optionally parse the artifact:

```sh
python3 -m json.tool labs/week-02-networking/examples/cidr-and-routing-checks.json
node scripts/check-curriculum.mjs
```

JSON parsing checks syntax only; compare your calculations and rule decisions to the artifact for semantic practice. The manifest checker checks repository navigation/contracts; missing later-week lessons may still be reported during staged curriculum implementation. Neither tool calls AWS.

Open [day-08.html](day-08.html), try an incomplete submission, answer all five questions, inspect explanations, reload to check saved answers/checklist/score, then reset this day only. Storage key: `aws-training-week02-day08`. Storage can be blocked for local files; the page reports when it falls back to in-memory progress. Keep a private worksheet if persistence is unavailable.

## Definition of done

- [ ] All local decisions above include reasons and expected evidence.
- [ ] Your drawing meets this day's acceptance checklist.
- [ ] Quiz score is at least 4/5; explain every corrected answer.
- [ ] Distinguish simulated evidence from unverified live connectivity, cost and availability.
- [ ] No AWS changes, credentials, live traffic probes or cloud cleanup were required.

## Key takeaways

SGs allow tracked conversations; NACLs evaluate each direction independently. Check both endpoints and subnet boundaries.

## Official references

- [Security groups](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html)
- [Network ACLs](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html)

Revalidate current pricing, quotas, NAT modes, Region availability, field definitions and console labels before separately approved live use. These references explain services; they do not authorize deployment.

## Next lesson

[Next: Day 09 — VPC Flow Logs & Network Troubleshooting](../day-09/day-09-notes.md) · [Week overview](../README.md)
