# AWS Training Labs Remaining Days Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Complete the local-first AWS curriculum from Week 01 Day 03 through Week 10 Day 50 with correctly scoped files, standalone exercises, navigation, and verification.

**Architecture:** Use the existing Markdown lesson plus standalone HTML exercise pattern. Work week by week, with exact `labs/week-XX-<topic>/day-YY/` ownership; add only local-verifiable artifacts that materially support the week's deliverable. Architecture diagrams remain learner-created, while notes provide drawing checklists.

**Tech Stack:** Markdown, standalone HTML/CSS/JavaScript, Node.js built-ins for repository checks, TypeScript/NestJS/Docker/CDK/Terraform only in explicitly scoped local artifacts.

**Spec:** `docs/superpowers/specs/2026-11-24-aws-training-remaining-days-design.md`

## Global Constraints

- The roadmap in `docs/README.md` is the source of truth for Day 03–Day 50 titles and week boundaries.
- Every remaining day uses `day-XX/` and contains `day-XX-notes.md` and `day-XX.html`.
- The required completion path is local-only; no AWS resource creation is required.
- Optional live AWS commands must state identity, region, cost, permissions, and cleanup requirements.
- Never commit credentials, access keys, account numbers, secrets, real customer data, or unapproved `.env` files.
- Use synthetic ERP data and `ap-southeast-1` as the training reference region.
- Architecture exercises describe learner-drawn diagrams; do not create new architecture diagrams.
- Every HTML exercise has answer checking, score/reset behavior, and a unique `localStorage` key.
- Use official AWS references and label pricing, quotas, console labels, and service availability for revalidation.
- Preserve unrelated existing changes and stage only files belonging to this work when committing.

## Review Focus

- **Wrong day/week ownership:** each Day 03–50 title, folder, index link, and next-day link must agree; pin this with a curriculum manifest check in Task 1.
- **HTML state collisions:** two daily quizzes must not share progress; pin this with unique storage-key checks and representative browser/manual checks in Task 1.
- **Cloud-cost ambiguity:** live-looking commands must not be required or silently billable; pin this with a guardrail scan and week-specific notes review in Tasks 2–11.
- **Architecture ownership drift:** no new diagram is presented as completed infrastructure; pin this with a repository artifact and text scan in Task 11.
- **Tool-dependent artifact claims:** TypeScript, Docker, CDK, Terraform, policy, and JSON examples must have local syntax/dry-run evidence; pin this with task-specific checks in Tasks 3–10.

---

### Task 1: Curriculum manifest, shared exercise contract, and navigation baseline

**Files:**
- Create: `scripts/check-curriculum.mjs`
- Create: `scripts/curriculum-manifest.json`
- Modify: `README.md`
- Modify: `docs/README.md`
- Modify: `labs/week-01-fundamentals/README.md`
- Modify: `labs/week-01-fundamentals/day-01/README.md`
- Modify: `labs/week-01-fundamentals/day-01/day-01-notes.md`
- Modify: `labs/week-01-fundamentals/day-02/day-02-notes.md` only where navigation or wording is stale

**Interfaces:**
- `curriculum-manifest.json` is the exact Day 03–Day 50 mapping used by the checker and indexes.
- `check-curriculum.mjs` accepts the repository root as an optional argument and exits non-zero for missing, duplicate, misplaced, or broken local lesson links.

- [ ] **Step 1: Record the 48-day manifest** with exact roadmap titles, week slug, day folder, notes path, HTML path, and expected next-day target.
- [ ] **Step 2: Implement the dependency-free checker** using Node.js built-ins; verify local Markdown/HTML targets, title/folder alignment, unique quiz storage keys, and absence of unexpected architecture diagram additions.
- [ ] **Step 3: Repair existing stale navigation** so Day 01 no longer says Day 02 will be created and Day 02 links to Day 03's final path.
- [ ] **Step 4: Update root/docs/week indexes** to reflect the selected architecture ownership, local-first requirement, exact links, and planned/completed status without claiming diagrams were generated.
- [ ] **Step 5: Run `node scripts/check-curriculum.mjs`** and confirm it reports expected missing Day 03–50 files before lesson creation; after later tasks it must pass with zero errors.

### Task 2: Week 01 completion — IAM, CLI, billing, and account audit

**Files:**
- Create: `labs/week-01-fundamentals/day-03/day-03-notes.md`
- Create: `labs/week-01-fundamentals/day-03/day-03.html`
- Create: `labs/week-01-fundamentals/day-04/day-04-notes.md`
- Create: `labs/week-01-fundamentals/day-04/day-04.html`
- Create: `labs/week-01-fundamentals/day-05/day-05-notes.md`
- Create: `labs/week-01-fundamentals/day-05/day-05.html`
- Modify: `labs/week-01-fundamentals/README.md`
- Create: `labs/week-01-fundamentals/day-03/examples/least-privilege-policy.json`
- Create: `labs/week-01-fundamentals/day-05/account-cost-guardrails.md`

- [ ] **Step 1: Write Day 03** on users/groups/roles/policies with a synthetic least-privilege policy exercise and learner architecture checklist.
- [ ] **Step 2: Write Day 04** on CLI v2 and Identity Center with safe profile inspection and temporary-credential verification; do not require login or mutation.
- [ ] **Step 3: Write Day 05** on Budgets, cost alerts, billing visibility, and CIS-oriented review with a zero-spend local checklist.
- [ ] **Step 4: Create each standalone quiz** with unique keys `aws-training-week01-day03`, `...day04`, and `...day05`; include score target and reset.
- [ ] **Step 5: Update Week 01 status/navigation** and run the manifest checker plus JSON syntax validation for any policy.

### Task 3: Week 02 networking and Multi-AZ VPC baseline

**Files:**
- Create: `labs/week-02-networking/README.md`
- Create: `labs/week-02-networking/day-06/day-06-notes.md`
- Create: `labs/week-02-networking/day-06/day-06.html`
- Create: `labs/week-02-networking/day-07/day-07-notes.md`
- Create: `labs/week-02-networking/day-07/day-07.html`
- Create: `labs/week-02-networking/day-08/day-08-notes.md`
- Create: `labs/week-02-networking/day-08/day-08.html`
- Create: `labs/week-02-networking/day-09/day-09-notes.md`
- Create: `labs/week-02-networking/day-09/day-09.html`
- Create: `labs/week-02-networking/day-10/day-10-notes.md`
- Create: `labs/week-02-networking/day-10/day-10.html`
- Create: `labs/week-02-networking/examples/cidr-and-routing-checks.json`

- [ ] **Step 1: Add the week README** with five exact day links, local-only/cost guardrails, and the VPC baseline deliverable.
- [ ] **Step 2: Write Days 06–08** covering CIDR/subnets, routing/IGW/NAT, and SG versus NACL with calculation and rule-table exercises.
- [ ] **Step 3: Write Days 09–10** covering flow logs/troubleshooting and synthesis of the tiered Multi-AZ VPC; architecture stays learner-drawn.
- [ ] **Step 4: Add five quiz pages** with unique storage keys and questions that test route direction, statefulness, CIDR boundaries, and failure isolation.
- [ ] **Step 5: Run local JSON/syntax checks and the manifest checker**; document that NAT gateway and flow-log live variants may incur cost.

### Task 4: Week 03 S3 storage and NestJS integration

**Files:**
- Create: `labs/week-03-s3/README.md`
- Create: `labs/week-03-s3/day-11/day-11-notes.md`
- Create: `labs/week-03-s3/day-11/day-11.html`
- Create: `labs/week-03-s3/day-12/day-12-notes.md`
- Create: `labs/week-03-s3/day-12/day-12.html`
- Create: `labs/week-03-s3/day-13/day-13-notes.md`
- Create: `labs/week-03-s3/day-13/day-13.html`
- Create: `labs/week-03-s3/day-14/day-14-notes.md`
- Create: `labs/week-03-s3/day-14/day-14.html`
- Create: `labs/week-03-s3/day-15/day-15-notes.md`
- Create: `labs/week-03-s3/day-15/day-15.html`
- Create: `labs/week-03-s3/examples/s3-policy-and-lifecycle.json`
- Create: `labs/week-03-s3/examples/upload-contract.ts`

- [ ] **Step 1: Write Days 11–12** on storage classes/lifecycle and bucket policy/block-public-access/KMS reasoning using synthetic invoice objects.
- [ ] **Step 2: Write Days 13–14** with a local NestJS-compatible presigned-upload and multipart/streaming seam; keep AWS SDK calls behind an injectable boundary and test without credentials.
- [ ] **Step 3: Write Day 15** on CRR and storage cost optimization with replication ownership, failure, and cleanup reasoning.
- [ ] **Step 4: Add five quizzes** covering object ownership, encryption, presigned URL boundaries, multipart failure recovery, and replication cost.
- [ ] **Step 5: Run local tests/syntax checks** for any TypeScript, policy, or JSON artifact and state that S3/KMS/CRR live variants are optional and potentially billable.

### Task 5: Week 04 compute and serverless

**Files:**
- Create: `labs/week-04-lambda/README.md`
- Create: `labs/week-04-lambda/day-16/day-16-notes.md`
- Create: `labs/week-04-lambda/day-16/day-16.html`
- Create: `labs/week-04-lambda/day-17/day-17-notes.md`
- Create: `labs/week-04-lambda/day-17/day-17.html`
- Create: `labs/week-04-lambda/day-18/day-18-notes.md`
- Create: `labs/week-04-lambda/day-18/day-18.html`
- Create: `labs/week-04-lambda/day-19/day-19-notes.md`
- Create: `labs/week-04-lambda/day-19/day-19.html`
- Create: `labs/week-04-lambda/day-20/day-20-notes.md`
- Create: `labs/week-04-lambda/day-20/day-20.html`
- Create: `labs/week-04-lambda/examples/local-handler.ts`

- [ ] **Step 1: Write Days 16–18** on EC2 choices/user data, Lambda lifecycle, and cold starts/concurrency/memory using local TypeScript handlers and timing exercises.
- [ ] **Step 2: Write Days 19–20** on API Gateway integration and a serverless TypeScript/NestJS microservice boundary with local request tests.
- [ ] **Step 3: Add quizzes** covering execution environment reuse, timeout/concurrency, HTTP/REST API trade-offs, and handler contracts.
- [ ] **Step 4: Run TypeScript syntax/tests where artifacts exist** and make any EC2/Lambda/API Gateway deployment sequence explicitly optional.

### Task 6: Week 05 relational and NoSQL databases

**Files:**
- Create: `labs/week-05-database/README.md`
- Create: `labs/week-05-database/day-21/day-21-notes.md`
- Create: `labs/week-05-database/day-21/day-21.html`
- Create: `labs/week-05-database/day-22/day-22-notes.md`
- Create: `labs/week-05-database/day-22/day-22.html`
- Create: `labs/week-05-database/day-23/day-23-notes.md`
- Create: `labs/week-05-database/day-23/day-23.html`
- Create: `labs/week-05-database/day-24/day-24-notes.md`
- Create: `labs/week-05-database/day-24/day-24.html`
- Create: `labs/week-05-database/day-25/day-25-notes.md`
- Create: `labs/week-05-database/day-25/day-25.html`
- Create: `labs/week-05-database/examples/erp-access-patterns.json`

- [ ] **Step 1: Write Days 21–22** on RDS Multi-AZ/read replicas and backup/snapshot/PITR with local restore thought experiments.
- [ ] **Step 2: Write Days 23–24** on DynamoDB keys/indexes and single-table design using synthetic ERP access patterns and capacity reasoning.
- [ ] **Step 3: Write Day 25** on Redis caching, invalidation, stampede prevention, and failure fallback with a local cache seam.
- [ ] **Step 4: Add quizzes and local data-model examples**; verify JSON/TypeScript syntax and label RDS/DynamoDB/ElastiCache live exercises as optional.

### Task 7: Week 06 event-driven architecture

**Files:**
- Create: `labs/week-06-messaging/README.md`
- Create: `labs/week-06-messaging/day-26/day-26-notes.md`
- Create: `labs/week-06-messaging/day-26/day-26.html`
- Create: `labs/week-06-messaging/day-27/day-27-notes.md`
- Create: `labs/week-06-messaging/day-27/day-27.html`
- Create: `labs/week-06-messaging/day-28/day-28-notes.md`
- Create: `labs/week-06-messaging/day-28/day-28.html`
- Create: `labs/week-06-messaging/day-29/day-29-notes.md`
- Create: `labs/week-06-messaging/day-29/day-29.html`
- Create: `labs/week-06-messaging/day-30/day-30-notes.md`
- Create: `labs/week-06-messaging/day-30/day-30.html`
- Create: `labs/week-06-messaging/local-worker/idempotent-worker.ts`
- Create: `labs/week-06-messaging/local-worker/idempotent-worker.test.ts`

- [ ] **Step 1: Write Days 26–28** on SQS semantics, SNS fanout, and EventBridge routing with local message fixtures.
- [ ] **Step 2: Write Days 29–30** on retry/backoff/DLQ and an idempotent NestJS-style worker that can be run without AWS credentials.
- [ ] **Step 3: Add quizzes** for visibility timeout, ordering, fanout, event patterns, retry exhaustion, and idempotency keys.
- [ ] **Step 4: Run local worker tests/syntax checks** and document the distinction between local queue simulation and managed-service behavior.

### Task 8: Week 07 observability and auditing

**Files:**
- Create: `labs/week-07-observability/README.md`
- Create: `labs/week-07-observability/day-31/day-31-notes.md`
- Create: `labs/week-07-observability/day-31/day-31.html`
- Create: `labs/week-07-observability/day-32/day-32-notes.md`
- Create: `labs/week-07-observability/day-32/day-32.html`
- Create: `labs/week-07-observability/day-33/day-33-notes.md`
- Create: `labs/week-07-observability/day-33/day-33.html`
- Create: `labs/week-07-observability/day-34/day-34-notes.md`
- Create: `labs/week-07-observability/day-34/day-34.html`
- Create: `labs/week-07-observability/day-35/day-35-notes.md`
- Create: `labs/week-07-observability/day-35/day-35.html`
- Create: `labs/week-07-observability/examples/observability-fixtures.json`

- [ ] **Step 1: Write Days 31–33** on structured logs/Insights, custom metrics/filters/composite alarms, and CloudTrail governance.
- [ ] **Step 2: Write Days 34–35** on X-Ray/OpenTelemetry concepts and a central dashboard/alerting design with local structured-log fixtures.
- [ ] **Step 3: Add quizzes** that distinguish logs, metrics, traces, audit history, alert symptoms, and notification delivery.
- [ ] **Step 4: Run local JSON/log fixture checks** and label CloudWatch, CloudTrail, X-Ray, and Slack/email integrations as optional live variants.

### Task 9: Week 08 containers and CI/CD

**Files:**
- Create: `labs/week-08-containers/README.md`
- Create: `labs/week-08-containers/day-36/day-36-notes.md`
- Create: `labs/week-08-containers/day-36/day-36.html`
- Create: `labs/week-08-containers/day-37/day-37-notes.md`
- Create: `labs/week-08-containers/day-37/day-37.html`
- Create: `labs/week-08-containers/day-38/day-38-notes.md`
- Create: `labs/week-08-containers/day-38/day-38.html`
- Create: `labs/week-08-containers/day-39/day-39-notes.md`
- Create: `labs/week-08-containers/day-39/day-39.html`
- Create: `labs/week-08-containers/day-40/day-40-notes.md`
- Create: `labs/week-08-containers/day-40/day-40.html`
- Create: `labs/week-08-containers/docker/Dockerfile.nestjs`
- Create: `labs/week-08-containers/.github/workflows/ci.yml`

- [ ] **Step 1: Write Days 36–37** on multi-stage NestJS images and ECR policy/scanning/immutability with a local Docker build target.
- [ ] **Step 2: Write Days 38–39** on ECS/Fargate task/service roles and ALB routing/health checks with a learner architecture checklist.
- [ ] **Step 3: Write Day 40** on GitHub Actions test/build/push/deploy flow with push/deploy disabled unless explicitly enabled.
- [ ] **Step 4: Add quizzes and local Docker/CI validation**; verify Dockerfile syntax/build where Docker is available and never claim ECR/ECS deployment evidence from local checks.

### Task 10: Week 09 infrastructure as code

**Files:**
- Create: `labs/week-09-iac/README.md`
- Create: `labs/week-09-iac/day-41/day-41-notes.md`
- Create: `labs/week-09-iac/day-41/day-41.html`
- Create: `labs/week-09-iac/day-42/day-42-notes.md`
- Create: `labs/week-09-iac/day-42/day-42.html`
- Create: `labs/week-09-iac/day-43/day-43-notes.md`
- Create: `labs/week-09-iac/day-43/day-43.html`
- Create: `labs/week-09-iac/day-44/day-44-notes.md`
- Create: `labs/week-09-iac/day-44/day-44.html`
- Create: `labs/week-09-iac/day-45/day-45-notes.md`
- Create: `labs/week-09-iac/day-45/day-45.html`
- Create: `labs/week-09-iac/cdk/erp-network-stack.ts`
- Create: `labs/week-09-iac/cdk/cdk.json`
- Create: `labs/week-09-iac/terraform-comparison/main.tf`

- [ ] **Step 1: Write Days 41–42** on declarative/imperative trade-offs and CDK stacks/constructs/context; make CDK the primary path.
- [ ] **Step 2: Write Days 43–44** with a CDK synthable Multi-AZ VPC/database example and environment/Parameter Store patterns, using no deploy by default.
- [ ] **Step 3: Write Day 45** on CDK Pipelines/GitOps and include a bounded Terraform comparison/plan exercise rather than a second full implementation.
- [ ] **Step 4: Add quizzes and run `cdk synth`/Terraform validation only when tools and dependencies are already available**; otherwise run static checks and report the missing tool honestly.
- [ ] **Step 5: Verify every deploy/destroy command is opt-in, account-checked, region-checked, and paired with cleanup guidance.**

### Task 11: Week 10 capstone and learner-owned architecture

**Files:**
- Create: `labs/week-10-capstone/README.md`
- Create: `labs/week-10-capstone/day-46/day-46-notes.md`
- Create: `labs/week-10-capstone/day-46/day-46.html`
- Create: `labs/week-10-capstone/day-47/day-47-notes.md`
- Create: `labs/week-10-capstone/day-47/day-47.html`
- Create: `labs/week-10-capstone/day-48/day-48-notes.md`
- Create: `labs/week-10-capstone/day-48/day-48.html`
- Create: `labs/week-10-capstone/day-49/day-49-notes.md`
- Create: `labs/week-10-capstone/day-49/day-49.html`
- Create: `labs/week-10-capstone/day-50/day-50-notes.md`
- Create: `labs/week-10-capstone/day-50/day-50.html`
- Create: `docs/security/capstone-threat-model-template.md`
- Create: `docs/cost/capstone-cost-model-template.md`
- Create: `docs/runbooks/capstone-dr-and-failover-template.md`

- [ ] **Step 1: Write Days 46–49** on Well-Architected pillars, DR strategies, STRIDE/Security Hub reasoning, and cost/right-sizing exercises.
- [ ] **Step 2: Write Day 50** as the capstone defense rubric for the enterprise ERP reference system, explicitly requiring the learner to draw the final architecture.
- [ ] **Step 3: Add the threat-model, cost-model, and DR/runbook templates** with synthetic data, assumptions, review prompts, and no claim of production approval.
- [ ] **Step 4: Add five quizzes** testing trade-offs and failure scenarios rather than memorization of service names.
- [ ] **Step 5: Scan the repository** to confirm no new generated diagram is presented as the learner's completed capstone and that all templates link correctly.

### Task 12: Whole-curriculum verification and handoff

**Files:**
- Modify: `README.md`
- Modify: `docs/README.md`
- Modify: all week `README.md` files only for final status/link corrections
- Modify: `scripts/curriculum-manifest.json` if implementation paths differ from the plan

- [ ] **Step 1: Run `node scripts/check-curriculum.mjs`** and require zero missing days, duplicate days, wrong titles, broken local links, or storage-key collisions.
- [ ] **Step 2: Run Markdown and HTML syntax/link checks** available in the repository; external URLs are format-checked and reported separately from local-link results.
- [ ] **Step 3: Run artifact-specific checks** for JSON, TypeScript, Docker, CI YAML, CDK, Terraform, and policy files that were actually created; do not substitute a prose claim for command output.
- [ ] **Step 4: Manually inspect at least one quiz from each week** for answer checking, score, reset, localStorage, and next-day navigation; inspect all week README navigation.
- [ ] **Step 5: Review `git diff --check` and `git status --short`**, preserve unrelated changes, and stage only the curriculum/spec/plan files belonging to this request.
- [ ] **Step 6: Report completion with an exact count of created notes/HTML files, artifact checks run, skipped tool checks, and the explicit boundary that architecture diagrams and live AWS deployment were not performed.**


