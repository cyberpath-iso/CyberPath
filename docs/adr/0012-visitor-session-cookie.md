# 12. Visitors get a session cookie, not an account

Status: Accepted. Decided by the Tech Lead on 2026-12-30, after the Project Lead approved the [release 1 feature list](../release-1.md). Replaces decision 3.

Date: 2026-12-30

## Context

Decision 3 offered optional Google sign-in to save progress. CyberQuest is now a place to try things out, with no points or ranking (decision 16), so there is little left that is worth an account. Sign-in would also add an auth library, a store of names and email addresses, and rules for merging a guest's progress into an account.

## Decision

- Visitors have no accounts and no sign-in. We do not use Better Auth or Google sign-in.
- The first time a visitor does something worth remembering, such as starting a challenge or sending the quiz, the server makes a random session token and sets it in a cookie. Reading pages sets no cookie.
- The cookie is `HttpOnly`, `Secure` and `SameSite=Lax`. The token has at least 128 bits of randomness, and the database stores only its SHA-256 hash.
- For each session we keep the challenges started and solved, hints used, reactions and quiz answers. We never ask for a name or an email address.
- A button clears everything saved for the session and removes the cookie. Sessions unused for 180 days are deleted.
- A short privacy notice explains this in plain words.

This is about visitors. Editorial signs in to Sanity, which has its own login (decision 4). The three sections still share design and progress, but not the sign-in that decision 2 mentions.

## Consequences

There is no visitor login to attack and no list of members to leak. A leaked database does not let anyone take over a session, because it holds only hashes. Clearing cookies or changing device starts a visitor over, and people who share a browser share progress until someone clears it. If we want accounts later, we write a new note.
