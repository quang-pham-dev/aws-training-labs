# Capstone DR and Failover Runbook Template

This is a synthetic runbook draft. Do not execute against a live account without explicit approval and a named incident owner.

## Scenario

- Trigger and detection evidence:
- Scope/customer impact:
- RTO/RPO:
- Incident commander and communications owner:

## Procedure

1. Confirm account, Region, incident scope and blast radius.
2. Freeze unsafe writes or deployments and preserve evidence.
3. Validate backup/replica freshness and choose the approved recovery target.
4. Switch traffic only after health, data and authorization checks pass.
5. Run smoke tests, reconcile writes and announce service state.
6. Decide failback criteria; do not delete the primary or evidence prematurely.

## Verification and cleanup

Record timestamps, commands/results, data reconciliation, unresolved risk, residual resources, retention owner and follow-up test date. Never place credentials or real customer data in this template.
