# 8. Points-based recommendations

Status: Proposed

Date: 2026-11-11

## Context

Career Pathways recommends security specializations. An AI model costs money per request and gives different answers each time. It also cannot really be tested.

## Decision

We use a points system. The researchers set the weights. Quiz answers and solved challenges add points to specializations. We show the top three along with what earned them.

## Consequences

The same answers always give the same result, so we can test it. Members can see why they got each match. The weights live in `content/careers` and the researchers can tune them without code changes.
