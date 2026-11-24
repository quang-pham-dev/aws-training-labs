# Routing Tables, Internet Gateway & NAT Gateways

> **AWS Training · Week 02 / Day 07** · 60 minutes · Networking
> [Week overview](../README.md) · [Previous: Day 06](../day-06/day-06-notes.md) · [Interactive exercise](day-07.html)

## Learning outcomes

- [ ] Choose routes by destination and longest matching prefix.
- [ ] Trace initiated traffic and responses through a public zonal NAT.
- [ ] Separate internet egress, public ingress, and isolated data routing.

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

A route table belongs to a VPC and is associated with subnets; without an explicit association a subnet uses the main table. Select a route by the packet's destination, using the most specific matching prefix. A route is a path, not a security permission. IPv4 and IPv6 routes are independent; this lesson models IPv4 only.

An internet gateway (IGW) provides the VPC internet path. For direct IPv4 internet communication an instance also needs a public IPv4/Elastic IP, permissive intended security controls, and a working application. A private address plus an IGW route alone is insufficient.

This fixture deliberately models **zonal public NAT gateways**, one per AZ, in public subnets with Elastic IPs and an IGW path. App A uses nat-a and app B uses nat-b. These gateways translate outbound connections and their replies; they do not accept unsolicited inbound connections to apps. NAT is not a general firewall or an inbound load balancer. Private NAT connectivity is different and is not an internet egress substitute. AWS also documents Regional NAT options: revalidate available modes, routing and costs before choosing a live design; do not generalize this zonal fixture to every NAT mode.

A single zonal NAT shared across AZs saves a gateway-hour component but adds cross-AZ dependency and possible transfer cost. Two zonal NATs improve egress failure isolation while increasing baseline cost. Neither design makes a single app or database highly available.

## Required local hands-on

Shared artifact: [cidr-and-routing-checks.json](../examples/cidr-and-routing-checks.json). Use synthetic labels only.

Use the JSON `routeTables` and record source subnet, destination, chosen prefix, target, and return-path assumptions for each `routeChecks` entry.

| Associated subnets | Destination | Target (synthetic label) |
|---|---|---|
| All six | 10.20.0.0/16 | local |
| Public A/B | 0.0.0.0/0 | igw-training |
| App A | 0.0.0.0/0 | nat-a |
| App B | 0.0.0.0/0 | nat-b |
| Data A/B | No default route | None |

- App A `10.20.10.10` to synthetic external `198.51.100.20:443`: `/0` to nat-a, then public A's IGW path; return uses existing NAT state. The external address is documentation-only; do not probe it.
- App A to data B `10.20.21.10:5432`: `/16` local beats `/0`. SG/NACL approval remains necessary; NAT is not involved.
- Data A to `198.51.100.20`: no route, since only `/16` local matches VPC destinations.
- Public A to `203.0.113.10`: `/0` IGW, conditional on public addressing/security; a route alone proves no connection.
- Remove nat-a on paper: app A internet egress fails; app B retains its nat-b route. Existing internal local routes remain, subject to surviving resources.

Now write a wrong-route variant: app B points to nat-a. Identify both the AZ A failure dependency and potential cross-AZ transfer cost. Do not replace the fixture or create a gateway.

## Learner-owned architecture practice

Draw this yourself on paper or in your own drawing tool; no diagram is generated for you.

- [ ] Associate each subnet with its table; show local and default destinations.
- [ ] Place zonal nat-a/nat-b in public A/B with IGW connectivity.
- [ ] Trace outbound HTTPS and its stateful NAT reply separately from unsolicited inbound.
- [ ] Mark no default route on data and the single-NAT trade-off.

## Verification and expected evidence

Five destination lookups match the fixture. The local data route wins over default. App B survives loss of nat-a in the two-zonal-NAT model. No claim of internet access follows from a table alone.

From repository root, optionally parse the artifact:

```sh
python3 -m json.tool labs/week-02-networking/examples/cidr-and-routing-checks.json
node scripts/check-curriculum.mjs
```

JSON parsing checks syntax only; compare your calculations and rule decisions to the artifact for semantic practice. The manifest checker checks repository navigation/contracts; missing later-week lessons may still be reported during staged curriculum implementation. Neither tool calls AWS.

Open [day-07.html](day-07.html), try an incomplete submission, answer all five questions, inspect explanations, reload to check saved answers/checklist/score, then reset this day only. Storage key: `aws-training-week02-day07`. Storage can be blocked for local files; the page reports when it falls back to in-memory progress. Keep a private worksheet if persistence is unavailable.

## Definition of done

- [ ] All local decisions above include reasons and expected evidence.
- [ ] Your drawing meets this day's acceptance checklist.
- [ ] Quiz score is at least 4/5; explain every corrected answer.
- [ ] Distinguish simulated evidence from unverified live connectivity, cost and availability.
- [ ] No AWS changes, credentials, live traffic probes or cloud cleanup were required.

## Key takeaways

Routes choose destinations; security and addressing still matter. Zonal NAT design trades cost against AZ failure dependency.

## Official references

- [Route priority](https://docs.aws.amazon.com/vpc/latest/userguide/route-tables-priority.html)
- [Internet gateways](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Internet_Gateway.html)
- [NAT gateways and connectivity types](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html)
- [Zonal NAT gateway basics](https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-basics.html)
- [Amazon VPC pricing](https://aws.amazon.com/vpc/pricing/)

Revalidate current pricing, quotas, NAT modes, Region availability, field definitions and console labels before separately approved live use. These references explain services; they do not authorize deployment.

## Next lesson

[Next: Day 08 — Deep Dive into Security Groups vs. Network ACLs](../day-08/day-08-notes.md) · [Week overview](../README.md)
