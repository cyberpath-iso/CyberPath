# 14. Request validation with Zod, rate limits in Postgres

Status: Accepted. Decided by the Tech Lead on 2026-12-02.

Date: 2026-12-02

## Context

TypeScript types in the API contract only check our own code. They do not stop a malicious request at runtime. Decision 6 also needs a rate limit on answer attempts. A separate Redis service would add another account and secret for very little traffic.

## Decision

Every request body in the API contract gets a Zod schema in `src/contracts`, and route handlers reject anything that fails it with `invalid_input`. Answer attempts are limited to 10 a minute per visitor session and 100 a minute per IP address, counted in a Postgres table. This settles the limit decision 6 proposed. Going over returns 429 with `retryAfterSeconds`.

## Consequences

Bad input is stopped at the door, and the contract's types and runtime checks come from one source. The IP limit is higher because visitors on the same campus network can share one address, and a low limit would lock out a whole room during an event. It still slows down someone who keeps starting new sessions. The rate limit needs no extra service. If traffic ever grows enough to strain the database, we move the counter to Redis in a new note.
