# 6. Answers checked on the server

Status: Proposed

Date: 2026-11-11

## Context

If answers reach the browser, anyone can open dev tools and read them. A leaked answer ruins a challenge for everyone.

## Decision

Answers are checked only on the server. They are stored as HMAC-SHA-256 digests made with a secret key. The server replies only "correct" or "not yet". Attempts are rate limited. We propose 10 attempts a minute per challenge.

## Consequences

A database leak alone does not reveal answers because the key is kept apart from the data. The rate limit slows guessing. Any change to scoring or answer checks needs two approvals.
