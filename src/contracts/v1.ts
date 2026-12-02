/**
 * CyberPath API contract, version 1 (draft for review).
 *
 * Every request a screen can make under /api/v1 and the reply it gets.
 * Frontend builds against these types with mock data; backend implements them.
 * Changing anything here needs the Tech Lead plus one frontend and one backend reviewer.
 *
 * Shared rules:
 * - The player is identified by the session cookie (a guest or a Google member). No ids in URLs for "me".
 * - Errors always use ApiError with the HTTP status shown next to each code.
 * - Answers never appear in any reply. The server only says "correct" or "not_yet".
 */

// ---------- Shared ----------

export type Track =
  "osint" | "forensics" | "network" | "web" | "crypto" | "incident-response";

export type Difficulty = "easy" | "medium" | "hard";

export type ApiErrorCode =
  | "invalid_input" // 400: the body or a parameter failed validation
  | "unauthorized" // 401: no session; the screen should start a guest session
  | "not_found" // 404
  | "rate_limited" // 429: too many attempts; see retryAfterSeconds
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

// ---------- Player ----------

/** GET /api/v1/me */
export interface MeResponse {
  player: {
    id: string;
    kind: "guest" | "member";
    displayName: string | null; // null for guests
  };
  progress: {
    points: number;
    solvedCount: number;
  };
}

// ---------- Flow 1: browse and start a challenge ----------

export interface ChallengeSummary {
  id: string;
  title: string;
  track: Track;
  difficulty: Difficulty;
  points: number;
  solved: boolean;
}

/** GET /api/v1/challenges?track=osint (track is optional) */
export interface ListChallengesResponse {
  challenges: ChallengeSummary[];
}

export interface ChallengeFile {
  name: string;
  url: string; // download link served from object storage
  sizeBytes: number;
}

export interface ChallengeDetail extends ChallengeSummary {
  instructions: string; // Markdown
  files: ChallengeFile[];
  hintsTotal: number;
  hintsUsed: number;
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
  pointsAwarded: number; // 0 for not_yet or an already-solved challenge
  solvedAt: Timestamp | null;
}

// ---------- Flow 3: get a hint ----------

/** POST /api/v1/challenges/{id}/hints (no body). Reveals the next hint. */
export interface GetHintResponse {
  hint: {
    index: number; // 1-based
    text: string;
    pointCost: number; // taken off this challenge's points when solved
  };
  hintsRemaining: number;
}

// ---------- Flow 4: take the quiz ----------

export interface QuizQuestion {
  id: string;
  text: string;
  options: { id: string; label: string }[];
}

/** GET /api/v1/quiz */
export interface GetQuizResponse {
  quiz: {
    version: string; // ties answers to the weights they were scored with
    questions: QuizQuestion[];
  };
}

/** POST /api/v1/quiz/submissions */
export interface SubmitQuizRequest {
  quizVersion: string;
  answers: { questionId: string; optionId: string }[];
}

export interface SubmitQuizResponse {
  submissionId: string;
  submittedAt: Timestamp;
}

// ---------- Flow 5: get recommendations ----------

export interface RecommendationReason {
  source: "quiz" | "challenge";
  label: string; // e.g. "Solved: Packet trail" or "Quiz: enjoys investigating"
  points: number;
}

export interface Recommendation {
  specialization: {
    id: string;
    name: string;
    summary: string;
  };
  score: number;
  reasons: RecommendationReason[]; // every match shows what earned it
  resources: { title: string; url: string }[]; // approved links only, https
}

/** GET /api/v1/recommendations. Returns the top 3. */
export interface GetRecommendationsResponse {
  recommendations: Recommendation[];
  basedOn: {
    quizSubmitted: boolean;
    challengesSolved: number;
  };
}
