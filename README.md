# ☁️ AWS Hands-on Training Labs (10-Week Roadmap)

> 📖 **Master Learning Hub**: Explore our daily lessons, interactive quizzes, learner-owned architecture exercises, and ADRs in the **[Master Documentation Hub](./docs/README.md)**.

A comprehensive hands-on repository designed to refresh, solidify, and master core and advanced **Amazon Web Services (AWS)** concepts. Built with a production-grade mindset following the **AWS Well-Architected Framework**.

---

## 🎯 Repository Objectives

- **Solidify Core Knowledge**: Deep dive from foundations (IAM, Networking, Multi-AZ) to advanced architectures (Serverless, Event-Driven, Microservices).
- **Hands-on & Practical**: Required exercises run locally using synthetic data. Week-specific code/configuration is added only when it helps verify the learning outcome.
- **Production-Ready Documentation**: Record material Architecture Decision Records (ADRs), security checklists, operational runbooks, and cost models. Learners draw their own architecture diagrams; existing Day 01 diagrams are reference examples.
- **Infrastructure as Code (IaC)**: Practice AWS CDK in TypeScript with local synth/validation; Terraform is a comparison exercise. Deploy/push actions are optional, explicit, and require cost and cleanup guidance.

---

The baseline curriculum requires **no AWS account, credentials, paid resources, or live deployment**. Use `ap-southeast-1` as a design reference only. Each artifact declares its own local tools; no shared build system is required to read notes or open quizzes.

Day 01–02 materials are available; Day 03–50 remain planned. “Completed” in an index means materials are available, not proof of learner completion or deployed infrastructure. The [daily index](./docs/README.md) and [48-day manifest](./scripts/curriculum-manifest.json) reserve exact planned paths. Missing planned links are intentional until the corresponding lessons land.

Validate with `node scripts/check-curriculum.mjs` (optional repository-root argument); run checker regression tests with `node --test scripts/check-curriculum.test.mjs`. Before lesson creation the checker must fail for missing Day 03–50 notes/quizzes and planned index targets. After all curriculum tasks it must report zero errors.

## 📁 Repository Structure

```text
aws-training-labs/
├── labs/                          # Weekly hands-on lab modules
│   ├── week-01-fundamentals/      # Week 1: IAM, Security, CLI & Billing
│   ├── week-02-networking/        # Week 2: VPC, Subnets, Routing & Multi-AZ
│   ├── week-03-s3/                # Week 3: Storage (S3, Presigned URLs, Glacier)
│   ├── week-04-lambda/            # Week 4: Serverless, API Gateway & EC2
│   ├── week-05-database/          # Week 5: DynamoDB, RDS, Backup & Encryption
│   ├── week-06-messaging/         # Week 6: SQS, SNS, EventBridge & DLQ
│   ├── week-07-observability/     # Week 7: CloudWatch, CloudTrail, Tracing & Alarms
│   ├── week-08-containers/        # Week 8: Docker, ECR, ECS (Fargate) & CI/CD
│   ├── week-09-iac/               # Week 9: Infrastructure as Code (CDK / Terraform)
│   └── week-10-capstone/          # Week 10: Production System Design & High Availability
├── docs/                          # Curriculum index, references & operational docs
│   ├── adr/                       # Architecture Decision Records
│   ├── architecture/              # Existing references; new diagrams are learner-owned
│   ├── security/                  # Security checklists, threat models & sample policies
│   ├── cost/                      # Cost estimation, budget tracking & optimization plans
│   └── runbooks/                  # Incident response & operational deployment runbooks
├── infrastructure/                # Infrastructure provisioning code
│   ├── cdk/                       # AWS CDK (TypeScript)
│   └── docker/                    # Dockerfiles & docker-compose for local development
├── scripts/                       # Dependency-free curriculum manifest/checker
└── README.md                      # Roadmap, milestones, and repo guide
```

---

## 🗓️ 10-Week Roadmap & Deliverables

| Week | Focus Area | Key AWS Services | Deliverable | Status |
|:---:|:---|:---|:---|:---:|
| **[01](./labs/week-01-fundamentals/README.md)** | **AWS Fundamentals & Account Security** | IAM, MFA, AWS Organizations, Budgets, CLI | Local security/CIS review, CLI identity checklist, least-privilege policy examples. | 🟡 In Progress |
| **[02](./labs/week-02-networking/README.md)** | **Networking & Multi-AZ Architecture** | VPC, Subnets, IGW, NAT GW, Security Groups, NACLs | Multi-AZ VPC network baseline for multi-tier apps (Web/App/DB). | ⚪ Planned |
| **[03](./labs/week-03-s3/README.md)** | **Storage Services** | S3, Presigned URLs, Lifecycle Rules, KMS | NestJS service for S3 upload, secure download, streaming, and encryption. | ⚪ Planned |
| **[04](./labs/week-04-lambda/README.md)** | **Compute & Serverless** | EC2, Lambda, API Gateway, ALB | Serverless REST API in TypeScript (Lambda + API Gateway, cold start tuned). | ⚪ Planned |
| **[05](./labs/week-05-database/README.md)** | **Databases (SQL & NoSQL)** | DynamoDB, RDS (PostgreSQL/MySQL), Backup | Resilient data layer: RDS Multi-AZ + DynamoDB single-table design. | ⚪ Planned |
| **[06](./labs/week-06-messaging/README.md)** | **Event-Driven Architecture** | SQS, SNS, EventBridge, DLQ | Asynchronous background worker system with idempotency, retries & DLQ. | ⚪ Planned |
| **[07](./labs/week-07-observability/README.md)** | **Observability & Auditing** | CloudWatch, CloudTrail, X-Ray | Centralized structured logs, custom metrics, tracing & incident alert alarms. | ⚪ Planned |
| **[08](./labs/week-08-containers/README.md)** | **Containers & CI/CD** | Docker, ECR, ECS (Fargate), GitHub Actions | Local container build/test and CI examples; optional ECR push/ECS deployment. | ⚪ Planned |
| **[09](./labs/week-09-iac/README.md)** | **Infrastructure as Code (IaC)** | AWS CDK (TypeScript) / Terraform | Multi-environment reproducible infrastructure defined in code. | ⚪ Planned |
| **[10](./labs/week-10-capstone/README.md)** | **Production Architecture & Capstone** | Well-Architected, High Availability, DR | Learner-drawn capstone architecture, ADRs, threat model and cost model. | ⚪ Planned |

---

## 🛠️ Prerequisites & Tech Stack

- **AWS CLI v2** only for CLI exercises; account authentication is optional for the required local path. Live access uses IAM Identity Center (SSO) and least privilege.
- **Node.js** (>= 20) for the checker; TypeScript/NestJS only where an artifact declares them.
- **Docker & Docker Compose** for local containerization and service emulation.
- **AWS CDK** in TypeScript for Week 09 local validation; Terraform only for comparison/validation.
- **Recommended VS Code Extensions**:
  - AWS Toolkit
  - Draw.io Integration (to edit/view `.drawio` files)
  - Markdown Preview Enhanced / Mermaid Preview

---

## 📌 Development & Contribution Standards

1. **Lab Structure (`labs/week-xx/`)**:
   - `README.md`: Lab objectives, step-by-step instructions, and verification checklist.
   - `day-XX/day-XX-notes.md`: exact roadmap title, local practice, learner drawing checklist, verification, and next-day link.
   - `day-XX/day-XX.html`: standalone answer checking, score/reset, and a unique static localStorage progress key. See the [shared contract](./docs/README.md#shared-lesson-and-exercise-contract).
   - Functional source code and automated test/verification scripts.
2. **Architecture Decision Records (`docs/adr/`)**:
   - Every major technology or architecture choice (e.g., DynamoDB vs. Aurora Serverless, CDK vs. Terraform) is documented using the standard ADR format: *Status, Context, Decision, Consequences*.
3. **Security & Cost Guardrails**:
   - **Never commit secrets**: No AWS credentials, `.env` files, or access keys in git history.
   - **Cost limits**: Setup AWS Budgets with billing alert thresholds before launching billable resources.
   - **Optional live actions**: Verify identity, region, permissions, and cost before explicitly choosing a live variant. Follow its scoped cleanup instructions; required local exercises create no AWS resources.
