# 5. Challenges as files in the repo

Status: Proposed. Where the files live is replaced by [decision 9](0009-challenge-answers-in-a-private-repo.md).

Date: 2026-11-11

## Context

Challenge Developers hand challenges to the backend team. With no set handoff format, a challenge could go live with a broken or wrong answer.

## Decision

Each challenge is a small folder of files under `content/challenges`. The files are checked automatically and then loaded into the database. The exact format will be agreed in weeks 3 to 4.

## Consequences

Every challenge is reviewed like code and checked before it goes live. The repo must stay private because it holds answers. Screen code may not import content files. A lint rule enforces this for `src/app`.
