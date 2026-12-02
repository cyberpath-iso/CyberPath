# 12. Sign-in with Better Auth

Status: Accepted. Decided by the Tech Lead on 2026-12-02.

Date: 2026-12-02

## Context

Decision 3 says guests play without an account and Google sign-in is optional. Auth.js (NextAuth) has been maintained by the Better Auth team since September 2025 and now gets security fixes rather than new features, and new projects are advised to start on Better Auth. Better Auth is MIT licensed and stays open source after Vercel acquired it in July 2026.

## Decision

We use Better Auth with the Google provider for members and its anonymous sign-in for guests, so a guest's progress moves to their account when they sign in with Google. Sessions are stored in our Postgres database through the Drizzle adapter. Email and password sign-in stays turned off.

## Consequences

One library covers both guests and members, and we store no passwords. BE1 confirms in week 1 that guest-to-member linking works as described. We watch the project's direction under Vercel, since it is still MIT and could be forked if that changes.

## Sources

- Auth.js is now part of Better Auth: https://better-auth.com/blog/authjs-joins-better-auth
- Vercel acquires Better Auth: https://vercel.com/blog/vercel-acquires-better-auth
