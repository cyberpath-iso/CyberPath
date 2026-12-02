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

Settled questions:

- Hints: up to 2 per challenge, each taking 20% off that challenge's points (decision 16).
- `GET /api/v1/recommendations` works before the quiz, from solved challenges alone. `basedOn` tells the screen what was used (decision 16).
- Every request body gets a Zod schema here, checked at runtime by the route handlers (decision 14).

Left for the Day 2 review: does every screen in the release-1 feature list have the data it needs?
