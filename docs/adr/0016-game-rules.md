# 16. CyberQuest is for exploring, not scoring

Status: Accepted. Decided by the Tech Lead on 2026-12-30, after the Project Lead approved the [release 1 feature list](../release-1.md).

Date: 2026-12-30

## Context

CyberQuest should give people a small taste of what each kind of security work is like. Points and leaderboards reward those who are already good and put off beginners, who need this most. Frontend and backend also need one answer on how hints and career matches work.

## Decision

- Challenges are labelled easy, medium or hard. All of them are open from the start, nothing is required, and a visitor can leave one at any time.
- There are no points, scores, leaderboards or badges.
- Each challenge has up to 2 hints, and hints are free. Wrong answers cost nothing. Only the rate limit applies (decision 14), and its message is friendly.
- After trying a challenge, solved or not, a visitor can say whether they liked it, found it okay, or it was not for them. This is optional.
- Every challenge links to the careers that do that kind of work, and every career page links to challenges to try.
- Career matches work from the quiz alone, from challenges alone, or from both. Liked and solved challenges add weight. Not solving, skipping or disliking a challenge never takes weight away.
- The weights in decision 8 stay on the server. Visitors see the reasons for a match in words, not numbers.
- A quiz submission is always matched with the weights of the quiz version it was answered on.

## Consequences

The rules are easy to explain, and nobody can fall behind. With no ranking there is little reason to cheat. What someone enjoyed becomes our best clue to what suits them, so Intelligence & Compliance sets weights for reactions as well as for the quiz. Changing a rule needs a new note.
