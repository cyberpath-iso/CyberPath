# Contracts

The API contract. It lists every request a screen can make and the reply it gets.

Owner: Technical Lead with both teams.

## Version 1 (draft)

The types are in [`v1.ts`](./v1.ts). Frontend builds against them with mock data; backend implements them.

| Flow                | Request                                                                        | Owner |
| ------------------- | ------------------------------------------------------------------------------ | ----- |
| Who am I            | `GET /api/v1/me`                                                               | BE1   |
| Browse and start    | `GET /api/v1/challenges`, `GET /api/v1/challenges/{id}`, `POST .../{id}/start` | BE2   |
| Submit an answer    | `POST /api/v1/challenges/{id}/attempts`                                        | BE2   |
| Get a hint          | `POST /api/v1/challenges/{id}/hints`                                           | BE2   |
| Take the quiz       | `GET /api/v1/quiz`, `POST /api/v1/quiz/submissions`                            | BE3   |
| Get recommendations | `GET /api/v1/recommendations`                                                  | BE3   |

Rules:

- The session cookie identifies the player, guest or member. No player ids in URLs.
- Every error uses `ApiError`. A 429 carries `retryAfterSeconds`.
- No reply ever contains an answer. Attempts only return `correct` or `not_yet`.
- A change to this contract needs the Tech Lead and one frontend and one backend reviewer.

Open questions for the review:

- Hint cost: points taken off the challenge, or a flat cost?
- Should `GET /api/v1/recommendations` work before the quiz, from solved challenges alone?
- Zod schemas for runtime validation, once the stack proposal is accepted.
