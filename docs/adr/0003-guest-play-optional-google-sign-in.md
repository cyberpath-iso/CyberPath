# 3. Guest play with optional Google sign-in

Status: Replaced by [decision 12](./0012-visitor-session-cookie.md) on 2026-12-30.

Date: 2026-11-11

## Context

The brief says accounts "if needed". Left vague, someone builds password login and we end up storing passwords. Stored passwords are a target and a duty we do not want.

## Decision

Guests can play right away with no account. Google sign-in is optional. It only saves progress. We store no passwords. We collect only an email address and a display name.

## Consequences

There is no password reset flow to build and no password store to protect. Guests lose their progress if they leave without signing in. Members without a Google account can still play as guests.
