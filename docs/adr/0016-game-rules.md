# 16. Game rules for scoring, hints and recommendations

Status: Accepted. Decided by the Tech Lead on 2026-12-02.

Date: 2026-12-02

## Context

The API contract left open how hints cost points, how scoring works and whether recommendations work before the quiz. Frontend and backend need one answer.

## Decision

- Each challenge has up to 2 hints. Each hint used takes 20% off that challenge's points, and the cost is shown before the hint is revealed.
- Points are given only on the first solve. Time is tracked for statistics but does not change points.
- Wrong answers cost nothing. Only the rate limit applies.
- Recommendations work before the quiz, based on solved challenges alone. The reply's `basedOn` field tells the screen what was used. Taking the quiz adds its weights.
- A quiz submission is always scored with the weights of the quiz version it was answered on.

## Consequences

The rules are simple to explain on screen and to test. Research tunes the weights, not these rules. Changing a rule needs a new note, because it changes scoring for everyone.
