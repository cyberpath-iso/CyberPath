# 9. Challenge answers in a private repo

Status: Proposed

Date: 2026-11-30

## Context

Decision 5 keeps challenges as files in this repo and says the repo must stay private because it holds answers. This repo is public. On a free GitHub account, a private repo loses branch protection and secret scanning, which we rely on for every change.

## Decision

Challenge content, including answers, hints and solution writeups, lives in a separate private repo, `cyberpath-iso/CyberPath-challenges`. This repo stays public and never holds an answer. The challenge loader lives here. At deploy time it reads the private repo with a read-only deploy key that DevSecOps keeps in the host's secret settings, and it stores each answer as an HMAC digest. This replaces the part of decision 5 about where challenge files live. Its review and checking rules still apply.

## Consequences

This repo keeps branch protection and secret scanning. Answers are only visible to the people added to the private repo: Challenge Developers, Backend 2, QA, AppSec, DevSecOps and the Tech Lead. The private repo has no enforced branch protection on the free plan, so reviews there depend on the team following the rules in its README. The deploy needs one more secret, the deploy key.
