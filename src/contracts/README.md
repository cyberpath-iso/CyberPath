# Contracts

The API contract. It lists every request a screen can make and the reply it gets.

Owner: Technical Lead with both teams.

## Version 1 (draft)

The types are in [`v1.ts`](./v1.ts) and the runtime checks for request bodies are in [`schemas.ts`](./schemas.ts). Frontend builds against them with mock data; backend implements them.

| Flow                  | Request                                                                        | Owner |
| --------------------- | ------------------------------------------------------------------------------ | ----- |
| Browse and start      | `GET /api/v1/challenges`, `GET /api/v1/challenges/{id}`, `POST .../{id}/start` | BE2   |
| Submit an answer      | `POST /api/v1/challenges/{id}/attempts`                                        | BE2   |
| Get a hint            | `POST /api/v1/challenges/{id}/hints`                                           | BE2   |
| Say if you enjoyed it | `PUT /api/v1/challenges/{id}/reaction`                                         | BE1   |
| Take the quiz         | `GET /api/v1/quiz`, `POST /api/v1/quiz/submissions`                            | BE3   |
| Get career matches    | `GET /api/v1/recommendations`                                                  | BE3   |
| Explore careers       | `GET /api/v1/careers`, `GET /api/v1/careers/{id}`                              | BE3   |
| Clear my progress     | `DELETE /api/v1/progress`                                                      | BE1   |

Rules:

- There are no accounts. A session cookie identifies the visitor, and the server sets it (decision 12). No visitor ids in URLs or replies.
- Every error uses `ApiError`. A 429 carries `retryAfterSeconds`, and the screen shows it as a friendly pause.
- No reply ever contains an answer. Attempts only return `correct` or `not_yet`.
- No reply contains points, scores or match weights (decision 16).
- A change to this contract needs the Tech Lead and one frontend and one backend reviewer.

Settled questions:

- Hints: up to 2 per challenge, free (decision 16).
- Career matches work from the quiz alone, from challenges alone, or from both. `basedOn` tells the screen what was used (decision 16).
- Challenges link to careers, and careers link back to challenges (decision 16).
- Every request body gets a Zod schema here, checked at runtime by the route handlers (decision 14).
- Answer attempts: 10 a minute per visitor session and 100 a minute per IP address (decision 14).
- Challenge files are static files served with the site, not object storage (decision 13).

Left for the Day 2 review:

- Does every screen in the release 1 feature list have the data it needs?
- What does the hints request return when no hints are left?
