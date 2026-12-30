/**
 * CyberPath API contract, version 1 (draft for review).
 *
 * Every request a screen can make under /api/v1 and the reply it gets.
 * Frontend builds against these types with mock data; backend implements them.
 * Changing anything here needs the Tech Lead plus one frontend and one backend reviewer.
 *
 * Shared rules:
 * - There are no accounts. A session cookie identifies the visitor (decision 12). The server sets it the
 *   first time a visitor changes something, so screens never handle it. No visitor ids in URLs or replies.
 * - Errors always use ApiError with the HTTP status shown next to each code.
 * - Answers never appear in any reply. The server only says "correct" or "not_yet".
 * - There are no points or scores in any reply (decision 16).
 * - Every request body has a Zod schema in schemas.ts. A body that fails it gets invalid_input (decision 14).
 */

// ---------- Shared ----------

export type Track =
  "osint" | "forensics" | "network" | "web" | "crypto" | "incident-response";

export type Difficulty = "easy" | "medium" | "hard";

export type ApiErrorCode =
  | "invalid_input" // 400: the body or a parameter failed validation
  | "not_found" // 404
  | "rate_limited" // 429: over 10 answer attempts a minute per session or 100 per IP address; see retryAfterSeconds
  | "server_error"; // 500

export interface ApiError {
  error: {
    code: ApiErrorCode;
    message: string;
    retryAfterSeconds?: number; // only with rate_limited
  };
}

/** ISO 8601 timestamp, e.g. "2026-12-07T09:30:00Z". */
export type Timestamp = string;

export interface CareerSummary {
  id: string;
  name: string;
  summary: string;
}

// ---------- Flow 1: browse and start a challenge ----------

export interface ChallengeSummary {
  id: string;
  title: string;
  track: Track;
  difficulty: Difficulty;
  tried: boolean; // true once this visitor has started it
  solved: boolean;
}

/** GET /api/v1/challenges?track=osint (track is optional) */
export interface ListChallengesResponse {
  challenges: ChallengeSummary[];
}

export interface ChallengeFile {
  name: string;
  url: string; // path to a static file served with the site (decision 13)
  sizeBytes: number;
}

export interface ChallengeDetail extends ChallengeSummary {
  instructions: string; // Markdown
  files: ChallengeFile[];
  hintsTotal: number;
  hintsUsed: number;
  reaction: Reaction | null; // null until the visitor picks one
  careers: CareerSummary[]; // careers that do this kind of work
  startedAt: Timestamp | null;
  solvedAt: Timestamp | null;
}

/** GET /api/v1/challenges/{id} */
export interface GetChallengeResponse {
  challenge: ChallengeDetail;
}

/** POST /api/v1/challenges/{id}/start (no body). Safe to call twice; keeps the first startedAt. */
export interface StartChallengeResponse {
  startedAt: Timestamp;
}

// ---------- Flow 2: submit an answer ----------

/** POST /api/v1/challenges/{id}/attempts */
export interface SubmitAnswerRequest {
  answer: string; // 1 to 200 characters; the server trims and normalizes it
}

export interface SubmitAnswerResponse {
  result: "correct" | "not_yet";
  solvedAt: Timestamp | null;
}

// ---------- Flow 3: get a hint ----------

/** POST /api/v1/challenges/{id}/hints (no body). Reveals the next hint. Hints are free. */
export interface GetHintResponse {
  hint: {
    index: number; // 1-based
    text: string;
  };
  hintsRemaining: number;
}

// ---------- Flow 4: say if you enjoyed it ----------

export type Reaction = "liked" | "okay" | "not_for_me";

/** PUT /api/v1/challenges/{id}/reaction. Optional, solved or not. Sending it again replaces the last one. */
export interface SetReactionRequest {
  reaction: Reaction;
}

export interface SetReactionResponse {
  reaction: Reaction;
}

// ---------- Flow 5: take the quiz ----------

export interface QuizQuestion {
  id: string;
  text: string;
  options: { id: string; label: string }[];
}

/** GET /api/v1/quiz */
export interface GetQuizResponse {
  quiz: {
    version: string; // ties answers to the weights they are matched with
    questions: QuizQuestion[];
  };
}

/** POST /api/v1/quiz/submissions. Matched with the weights of quizVersion, even if a newer quiz is out (decision 16). */
export interface SubmitQuizRequest {
  quizVersion: string;
  answers: { questionId: string; optionId: string }[];
}

export interface SubmitQuizResponse {
  submissionId: string;
  submittedAt: Timestamp;
}

// ---------- Flow 6: get career matches ----------

export interface RecommendationReason {
  source: "quiz" | "challenge";
  label: string; // e.g. "You liked: Packet trail" or "Quiz: enjoys investigating"
}

export interface Recommendation {
  career: CareerSummary;
  reasons: RecommendationReason[]; // every match shows what earned it, in words
}

/** GET /api/v1/recommendations. Up to 3, best match first. Empty until the visitor takes the quiz or tries a challenge. */
export interface GetRecommendationsResponse {
  recommendations: Recommendation[];
  basedOn: {
    quizSubmitted: boolean;
    challengesTried: number;
  };
}

// ---------- Flow 7: explore careers ----------

/** GET /api/v1/careers */
export interface ListCareersResponse {
  careers: CareerSummary[];
}

export interface CareerDetail extends CareerSummary {
  whatTheyDo: string; // Markdown
  skills: string[];
  certifications: string[];
  resources: { title: string; url: string }[]; // approved links only, https
  challenges: ChallengeSummary[]; // "try a taste of this"
}

/** GET /api/v1/careers/{id} */
export interface GetCareerResponse {
  career: CareerDetail;
}

// ---------- Flow 8: clear my progress ----------

// DELETE /api/v1/progress (no body). Deletes everything saved for this session, removes the cookie and
// replies 204 with no body. Safe to call when there is nothing to clear.
