# AWS Training Labs Remaining Days Design

## Intent

Complete the AWS Hands-on Training Labs curriculum for Week 01 Day 03 through
Week 10 Day 50. The repository is a guided, local-first learning workspace:
each day must be easy to open, study, practice, verify, and navigate without
requiring a live AWS deployment.

The primary success criterion is curriculum integrity: every lesson, quiz, and
week-level artifact lives under the correct week and day, and every index link
resolves to the intended file.

## Goals

- Create the 48 remaining daily lessons from the existing roadmap.
- Keep one canonical folder per week and one canonical folder per day.
- Provide notes and a dependency-free interactive HTML exercise for every day.
- Add week-specific local lab artifacts where the roadmap calls for code,
  policies, infrastructure, runbooks, or operational documentation.
- Preserve a zero-cost-by-default posture and make live AWS actions explicit.
- Keep architecture drawing as learner work: notes specify the design exercise
  and acceptance checklist, but the repository does not generate the diagram.
- Repair and complete navigation across root, docs, week, and day indexes.

## Non-goals

- Provisioning AWS resources, changing an AWS account, or requiring a live AWS
  account to complete the baseline lessons.
- Creating architecture diagrams for the learner.
- Replacing the existing Week 01 Day 01/Day 02 teaching approach.
- Introducing a web framework, build system, or runtime dependency solely for
  the lesson pages.
- Treating a passing local quiz or TypeScript check as proof of live AWS
  availability, production readiness, or current pricing.

## Anti-goals

- Do not place a lesson in a neighboring week because its AWS service overlaps.
- Do not hide cloud costs, credentials, account identifiers, or destructive
  commands in examples.
- Do not create one giant lesson file that represents multiple days.
- Do not silently turn the learner's architecture exercise into an authored
  diagram or a claim that infrastructure has been deployed.

## Existing constraints and conventions

- The roadmap in `docs/README.md` is the source of truth for Day 03–Day 50
  titles and week boundaries.
- Existing daily materials use `day-XX-notes.md` and `day-XX.html`.
- Interactive pages are standalone browser files and persist local progress
  with `localStorage`.
- The curriculum uses a production-ready learning loop: theory, architecture
  exercise, decision/operational reasoning, hands-on lab, verification, and
  quiz.
- The project reference region is `ap-southeast-1`; this is a training/design
  reference, not permission to deploy resources.
- Examples must use synthetic data and must never contain credentials, access
  keys, secrets, or real customer data.

## Approaches considered

### One curriculum-wide plan, executed week by week — selected

Use the existing roadmap as the master specification, create one plan covering
all remaining days, and split implementation into independently verifiable
week-sized tasks. Each task owns its week README, five daily lessons, quizzes,
and only the artifacts that belong to that week. This gives one reviewable
plan while preserving clear file ownership and allowing link checks after each
week.

### One plan per week

This would make each review smaller, but it would create nine plans and make
cross-week navigation, shared lesson conventions, and final completeness harder
to audit. It is unnecessary because the roadmap already defines stable weekly
boundaries.

### One large curriculum document, split later

This could be faster to draft, but it would weaken day-level file ownership and
make it easy to lose or duplicate content during the split. It conflicts with
the requirement to guarantee the correct file for every week and day.

## Proposed structure

```text
labs/
  week-XX-<topic>/
    README.md
    day-YY-<optional-short-name>/
      day-YY-notes.md
      day-YY.html
      <week-specific local artifact(s) when required>
docs/
  README.md
  adr/             # only decisions that are actually needed
  security/        # policies/checklists/models when required
  cost/            # cost models when required
  runbooks/        # operational procedures when required
```

Every day uses the exact simple `day-XX/` directory convention. This makes
week/day ownership machine-checkable and avoids navigation churn.

## Daily lesson contract

Every remaining day includes:

1. A title matching the roadmap exactly.
2. Learning outcomes and a time-boxed learning plan.
3. Focused AWS concepts with explicit boundaries and trade-offs.
4. A local-first hands-on exercise using synthetic data.
5. An architecture practice section that states what the learner should draw,
   while leaving the actual drawing to the learner.
6. Verification steps with expected local evidence and a clear distinction
   between local evidence and live AWS evidence.
7. A standalone HTML exercise with answer checking, score, reset, and
   `localStorage` progress persistence.
8. Definition of done, key takeaways, official references, and the next-day
   link.

## Week-level artifact policy

Artifacts are added only when they teach or verify the week's stated outcome.
They remain local-first and must include safe defaults and cleanup guidance.
The planned emphasis is:

- Week 01: IAM policy examples, CLI identity checks, billing/security
  checklists, and CIS-oriented review notes.
- Week 02: VPC/subnet/routing/security-group/NACL calculation and verification
  material; no live network required.
- Week 03: Local NestJS S3 integration seams, policy examples, upload/streaming
  tests, and storage lifecycle/replication reasoning.
- Week 04: Local TypeScript serverless handler/API exercises and EC2/Lambda
  comparison material.
- Week 05: SQL/NoSQL data-model examples, backup/PITR exercises, and cache
  behavior demonstrations using local tooling where practical.
- Week 06: Local producer/consumer worker exercises covering retries,
  idempotency, fanout, routing, and DLQ behavior.
- Week 07: Structured logging, metrics, audit, tracing, and alert design
  examples that can be verified locally.
- Week 08: Docker build/test artifacts and CI/CD configuration examples that
  do not push images or deploy without an explicit user action.
- Week 09: CDK/Terraform examples with synth/plan validation and explicit
  deploy/destroy guardrails.
- Week 10: ADR, threat-model, DR, cost-model, and capstone review templates;
  architecture diagrams remain learner-created.

These are implementation boundaries, not a promise to add an artifact when
notes and a quiz are sufficient. The final plan will name exact files per task.

## Builder decisions from review

- The default completion path is local-only. A lesson may describe an optional
  live AWS variant only when it clearly labels account prerequisites, expected
  cost, identity/region verification, and cleanup; the local exercise remains
  the required path.
- Notes and the standalone HTML exercise are mandatory for every remaining day.
  A roadmap deliverable becomes runnable code/configuration only when it adds
  meaningful learning value and can be verified locally without silently
  deploying infrastructure.
- Architecture diagrams are learner-owned. Existing documentation will be
  revised so repository-provided diagrams are examples/reference artifacts,
  while each remaining day specifies the learner's drawing checklist.
- Week 09 uses AWS CDK in TypeScript for the primary IaC implementation. A
  Terraform comparison and validation exercise may be included, but a second
  production-equivalent implementation is out of scope.
- The repository will not gain a mandatory shared package/toolchain solely to
  host lessons. Any artifact needing a tool declares its prerequisite and has a
  syntax or dry-run verification path where possible.
- “Zero-cost by default” means no live resource creation is required for the
  required path, no credentials or account data are committed, and every
  optional live command is visibly marked as billable or potentially billable
  with cleanup instructions.
- Markdown/link verification will use a repository-local checker or a
  dependency-free script defined by the implementation plan; external links
  are checked for presence/format, not treated as a claim of current content.
- ADRs are created only for decisions that materially affect the curriculum's
  reference architecture or operational policy; explanatory lesson notes do
  not require a redundant ADR.

## Verification strategy

- Check that every roadmap day has exactly one notes file and one HTML exercise.
- Check that all Markdown and HTML navigation links resolve to existing files.
- Check that each day title and week assignment matches `docs/README.md`.
- Run Markdown/link-oriented repository checks available in the workspace.
- Run local tests or syntax checks for any generated TypeScript, JSON, Docker,
  CDK, Terraform, or policy artifact.
- Manually inspect representative HTML exercises for scoring, reset, and
  localStorage behavior.
- Report cloud verification separately; no local check will be described as
  proof of a live AWS deployment.

## Open builder decisions

- Keep `day-XX` as the default directory name to minimize navigation churn.
- Use small reusable lesson-page patterns only if the repository's existing
  standalone HTML pages can support them without introducing a build step.
- Prefer official AWS documentation links and label time-sensitive pricing,
  service limits, and console labels as items to revalidate.

