# 1. One app, one deployment

Status: Proposed

Date: 2026-11-11

## Context

The project brief treats frontend and backend as separate teams that must work out how to communicate. Two apps would mean two deployments and two things to host and secure. It would also mean a lot of syncing between them. That is too much for 12 to 16 weeks.

## Decision

We build one Next.js app with one deployment. Both teams work in one repo. They meet at a written API contract under `/api/v1`.

## Consequences

There is one thing to host, secure and monitor. Frontend and backend still have a clear border because the contract is written down in `src/contracts`. Changes to the contract need the Technical Lead.
