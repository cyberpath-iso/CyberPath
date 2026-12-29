# 17. Accounts owned by the organization

Status: Accepted. Decided by the Tech Lead on 2026-12-02.

Date: 2026-12-02

## Context

We use several services: GitHub, Netlify, Neon, Google Cloud for sign-in, Sanity, Sentry, UptimeRobot and Google Drive. If they belong to personal accounts, the project breaks when that person graduates or leaves.

## Decision

- One organization Google account owns every service. Two people hold its keys: the Tech Lead and the Project Lead. Both use two-factor sign-in, and the recovery codes are kept outside chat.
- Both repos move into a free GitHub organization owned by that account.
- Everyone else uses their own account, invited with the least access their task needs. DevSecOps proposes production changes, and the Tech Lead or the Project Lead applies them.
- Passwords and keys live in a password manager and in the host's secret settings, never in chat or the repo.
- An access list in the team sheet records who has access to what. It is reviewed at the end of each phase, and people are removed the day they leave.

## Consequences

The project outlives any one member, and access can be checked at any time. Setting up the organization account and moving the repos takes about an hour.
