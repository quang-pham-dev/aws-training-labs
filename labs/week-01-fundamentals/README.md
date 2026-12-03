# 📂 Week 01 · AWS Fundamentals & Account Security

> 🧭 **Navigation**: [🏠 Master Learning Hub](../../docs/README.md) · **Week 01 Overview** · [Day 01 ➡️](./day-01/day-01-notes.md) · [Day 02 ➡️](./day-02/day-02-notes.md)

---

Required practice is local-only with synthetic data; no live AWS resources are required. Day 01–05 lessons and standalone quizzes are available. Day 06 remains a planned cross-week destination until the Week 02 task creates it. Completion statuses describe material availability, not account compliance or deployed infrastructure. Architecture drawings are learner-owned; Day 01 diagrams are existing reference examples. Follow the [shared lesson/exercise contract](../../docs/README.md#shared-lesson-and-exercise-contract).

## 🎯 Week 01 Objectives

Week 01 focuses on building an unshakeable foundation for cloud architecture and security:
- Master the global infrastructure footprint: Regions, Availability Zones (AZs), and Edge Locations.
- Understand the **Shared Responsibility Model** across IaaS, PaaS, and Serverless services.
- Secure the AWS root account, enforce Multi-Factor Authentication (MFA), and configure account budgeting guardrails.
- Setup AWS CLI v2 and establish a strict **Least-Privilege** IAM posture.

---

## 🗓️ Daily Lessons & Deliverables

| Day | Topic | Key Deliverable | Status |
|:---:|:---|:---|:---:|
| **[Day 01](./day-01/day-01-notes.md)** | **Global Infrastructure, HA & Shared Responsibility** | Learner drawing exercise, existing diagram reference, ADR-001 | ✅ Completed |
| **[Day 02](./day-02/day-02-notes.md)** | **Account Hardening, Root Security & MFA** | Account security baseline + CLI profile checklist | ✅ Completed |
| **[Day 03](./day-03/day-03-notes.md)** | **IAM Fundamentals: Users, Groups, Roles & Policies** | Granular Least-Privilege IAM Policy JSON | ✅ Available |
| **[Day 04](./day-04/day-04-notes.md)** | **AWS CLI v2 Setup & Least-Privilege Identity Management** | Local identity/profile verification; optional authenticated CLI | ✅ Available |
| **[Day 05](./day-05/day-05-notes.md)** | **Billing Alerts, AWS Budgets & CIS Benchmark Audit** | Local budget/security checklist and CIS-oriented review | ✅ Available |

---

## 📦 Week 01 Deliverables & Artifacts

- 🏛️ **Existing architecture reference**: [ERP Multi-AZ Architecture (`docs/architecture/day01/erp-multi-az.drawio.svg`)](../../docs/architecture/day01/erp-multi-az.drawio.svg)
- ⚖️ **Architecture Decision Record**: [ADR-001: AWS Primary Region Selection](../../docs/adr/ADR-001-region-selection.md)
- 🧪 **Interactive Web Exercise**: [Day 02 Account Security Quiz](./day-02/day-02.html)
- 🧪 **Interactive Web Exercise**: [Day 01 Interactive Quiz & Verification](../../labs/week-01-fundamentals/day-01/day-01.html)

Standalone exercises (target ≥ 4/5; each stores and resets only its own progress): [Day 03](./day-03/day-03.html) · [Day 04](./day-04/day-04.html) · [Day 05](./day-05/day-05.html).


## Week 01 completion path

1. Read [Day 03 IAM notes](./day-03/day-03-notes.md), review the [synthetic policy](./day-03/examples/least-privilege-policy.json), and predict the scoped requests locally.
2. Read [Day 04 CLI notes](./day-04/day-04-notes.md) and compare the synthetic profile/caller cases. CLI installation, SSO login, and live calls are optional, never completion prerequisites.
3. Read [Day 05 billing and review notes](./day-05/day-05-notes.md) and complete a private synthetic copy of the [account/cost guardrail worksheet](./day-05/account-cost-guardrails.md).

For each lesson, make your own architecture drawing from its acceptance checklist and score at least 4/5 in the quiz. JSON parsing and local quiz completion are learning evidence, not proof of live access, alert delivery, or CIS compliance. Never commit secrets or real account identifiers. No budget, security service, or workload creation is needed; future live work needs account/role/Region checks, current pricing review, and cleanup ownership.

Next: [Week 02 · Day 06 — VPC Fundamentals & CIDR Subnetting Calculations](../week-02-networking/day-06/day-06-notes.md) *(Planned; exact final path reserved.)*
