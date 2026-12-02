# 15. Testing with Vitest and Playwright, monitoring with free tiers

Status: Accepted. Decided by the Tech Lead on 2026-12-02.

Date: 2026-12-02

## Context

Answer checks, scoring and career matching must be right every time, and someone must know when the live site breaks.

## Decision

- Vitest unit tests are required for the answer check, scoring and career matching, and CI runs them on every pull request.
- Playwright tests cover the five core flows on the test site from week 6.
- Sentry's free plan reports errors, and UptimeRobot's free plan checks every 5 minutes that the site is up. Both are owned by the organization account.

## Consequences

The riskiest logic is tested before it merges, and DevSecOps hears about outages by email. DevSecOps confirms the current free-plan limits for Sentry and UptimeRobot when setting them up.
