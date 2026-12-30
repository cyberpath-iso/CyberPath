import { z } from "zod";
import type {
  SetReactionRequest,
  SubmitAnswerRequest,
  SubmitQuizRequest,
} from "./v1";

// Runtime checks for request bodies (decision 14). Each schema must produce
// its type in v1.ts. `satisfies` fails the typecheck if the two drift apart.

export const SubmitAnswerRequestSchema = z.object({
  answer: z.string().trim().min(1).max(200),
}) satisfies z.ZodType<SubmitAnswerRequest>;

export const SetReactionRequestSchema = z.object({
  reaction: z.enum(["liked", "okay", "not_for_me"]),
}) satisfies z.ZodType<SetReactionRequest>;

const Id = z.string().min(1).max(100);

export const SubmitQuizRequestSchema = z.object({
  quizVersion: Id,
  answers: z
    .array(z.object({ questionId: Id, optionId: Id }))
    .min(1)
    .max(100)
    // A repeated question would count its weights twice.
    .refine(
      (answers) =>
        new Set(answers.map((a) => a.questionId)).size === answers.length,
      "Each question can be answered once.",
    ),
}) satisfies z.ZodType<SubmitQuizRequest>;
