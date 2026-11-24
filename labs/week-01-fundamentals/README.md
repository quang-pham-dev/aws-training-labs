# 📂 Week 01 · AWS Fundamentals & Account Security

> 🧭 **Navigation**: [🏠 Master Learning Hub](../../docs/README.md) · **Week 01 Overview** · [Day 01 ➡️](./day-01/day-01-notes.md) · [Day 02 ➡️](./day-02/day-02-notes.md)

---

Required practice is local-only with synthetic data; no live AWS resources are required. Day 01–02 materials are available; Day 03–05 links reserve planned final paths. Completion statuses describe material availability, not account compliance or deployed infrastructure. Architecture drawings are learner-owned; Day 01 diagrams are existing reference examples. Follow the [shared lesson/exercise contract](../../docs/README.md#shared-lesson-and-exercise-contract).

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
| **[Day 03](./day-03/day-03-notes.md)** | **IAM Fundamentals: Users, Groups, Roles & Policies** | Granular Least-Privilege IAM Policy JSON | ⚪ Planned |
| **[Day 04](./day-04/day-04-notes.md)** | **AWS CLI v2 Setup & Least-Privilege Identity Management** | Local identity/profile verification; optional authenticated CLI | ⚪ Planned |
| **[Day 05](./day-05/day-05-notes.md)** | **Billing Alerts, AWS Budgets & CIS Benchmark Audit** | Local budget/security checklist and CIS-oriented review | ⚪ Planned |

---

## 📦 Week 01 Deliverables & Artifacts

- 🏛️ **Existing architecture reference**: [ERP Multi-AZ Architecture (`docs/architecture/day01/erp-multi-az.drawio.svg`)](../../docs/architecture/day01/erp-multi-az.drawio.svg)
- ⚖️ **Architecture Decision Record**: [ADR-001: AWS Primary Region Selection](../../docs/adr/ADR-001-region-selection.md)
- 🧪 **Interactive Web Exercise**: [Day 02 Account Security Quiz](./day-02/day-02.html)
- 🧪 **Interactive Web Exercise**: [Day 01 Interactive Quiz & Verification](../../labs/week-01-fundamentals/day-01/day-01.html)

Planned exercises: [Day 03](./day-03/day-03.html) · [Day 04](./day-04/day-04.html) · [Day 05](./day-05/day-05.html).
