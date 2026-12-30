# 11. Database: Neon Postgres with Drizzle

Status: Accepted. Decided by the Tech Lead on 2026-12-02.

Date: 2026-12-02

## Context

We need PostgreSQL for visitor sessions, progress, reactions, quiz answers, answer digests and rate limits, at no cost. Supabase's free tier pauses projects after a period of no use. Neon's Free plan gives 1 GB of storage per project, 100 compute-hours a month, scales to zero after 5 minutes idle, does not bill overages, and allows 10 branches per project, which suits test and preview databases.

## Decision

We use two Neon Free projects in an Asian region close to our users. One holds production only. The other has separate branches for development and the test site. Backend code talks to it through Drizzle ORM, and every schema change is a versioned migration in `src/server/db`. Only the Tech Lead and the Project Lead can reach the production project. DevSecOps proposes changes to it and they apply them (decision 17).

## Consequences

The database costs nothing and schema changes are reviewed like code. Compute hours are counted per project, so development and testing cannot use up production's hours. If a project does run out, its database stops until the next billing period, so nothing may keep production awake on a timer (decision 15). After 5 idle minutes the first request is slightly slower while the database wakes. 1 GB is far more than we need, but writes fail if we pass it, so DevSecOps watches storage and compute hours monthly.

## Sources

- Neon Free plan limits: https://neon.com/faqs/free-plan-limits-and-quotas
- Neon scale to zero: https://neon.com/faqs/managed-postgres-databases-free-tier
- Neon vs Supabase free plans: https://neon.com/guides/neon-vs-supabase-free-plan
