# Week 02 — Networking

Build and defend a local Multi-AZ tiered VPC baseline for a fictional ERP. All five lessons and standalone quizzes are available; no live account or deployment is required.

| Day | Notes | Standalone exercise |
|---|---|---|
| 06 | [VPC Fundamentals & CIDR Subnetting Calculations](day-06/day-06-notes.md) | [Day 06 quiz](day-06/day-06.html) |
| 07 | [Routing Tables, Internet Gateway & NAT Gateways](day-07/day-07-notes.md) | [Day 07 quiz](day-07/day-07.html) |
| 08 | [Deep Dive into Security Groups vs. Network ACLs](day-08/day-08-notes.md) | [Day 08 quiz](day-08/day-08.html) |
| 09 | [VPC Flow Logs & Network Troubleshooting](day-09/day-09-notes.md) | [Day 09 quiz](day-09/day-09.html) |
| 10 | [Multi-AZ Tiered VPC Baseline Synthesis](day-10/day-10-notes.md) | [Day 10 quiz](day-10/day-10.html) |

## Completion path and deliverable

Spend 60 minutes per day: learn concepts, calculate/evaluate synthetic fixtures, draw your own architecture, verify evidence, then score at least 4/5. A browser is sufficient for quizzes; Python 3 and Node.js are optional for local checks. Keep worksheets in private scratch files.

Deliver your six-subnet CIDR allocation, explicit route associations, SG/NACL rule decisions with reverse paths, flow-log investigation, and five failure-scenario decisions. Draw the two-AZ public/app/data architecture yourself using Day 10’s acceptance checklist. Week 02 supplies no completed architecture diagram.

[CIDR and routing fixture](examples/cidr-and-routing-checks.json) contains the shared synthetic inputs and expected reasoning checks; it is not deployable infrastructure or an AWS policy. References and verification are in each day’s notes. Local quiz/checker results cannot establish live connectivity, failover, application health or current pricing.

## Safety and cost

**Required path: local-only, synthetic, zero cloud spend.** Use paper/a local editor, a browser, and optionally Python 3/Node.js for static checks. No AWS account, login, CLI calls, deployment, or network probes are required. `ap-southeast-1` and AZ labels A/B are design references only, not discovered account topology. Never enter credentials, real account IDs, or customer traffic. No live AWS resources or repository architecture diagrams are created.

**Cost warning:** live NAT gateways incur gateway-hour and data-processing charges; public IPv4 addresses and data transfer can also cost money. Live VPC Flow Logs can incur delivery/ingestion, storage, retention, and query charges. Free Tier/credits and a budget alert do not guarantee zero spend. This lesson supplies no live mutation procedure. Any separately approved live variant must first verify account/role, Region, least-privilege permissions, current pricing, budget, retention, and cleanup owner. Cleanup would include approved removal of NAT gateways, release of unused allocated public IPs, removal of flow-log subscriptions and separately managed retained destinations/data, and review of residual charges; never delete shared data blindly. Required local work needs only disposable scratch-file cleanup and this day's quiz reset.

## Navigation

[Previous: Day 05 — billing and account review](../week-01-fundamentals/day-05/day-05-notes.md) · [Curriculum roadmap](../../docs/README.md) · [Next week: Day 11 — S3 storage](../week-03-s3/day-11/day-11-notes.md) (planned; exact target retained).
