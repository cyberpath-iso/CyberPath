# 7. No live vulnerable services

Status: Proposed

Date: 2026-11-11

## Context

Web security challenges often use a real vulnerable server. Running one on our platform is a security risk. Isolating it properly costs money we do not have.

## Decision

Web security challenges are simulated in the browser or given as code to review. No deliberately vulnerable code runs on the platform in release 1.

## Consequences

Our server stays a normal app with a normal attack surface. Some challenge types are harder to build this way. We can revisit live targets after release 1 with a separate isolated host.
