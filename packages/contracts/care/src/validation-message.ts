import { z } from "zod";
/** Local form feedback only; production API errors use their own safe public envelope. */
export function validationMessage(error: unknown, fallback: string): string {
  if (error instanceof z.ZodError) return error.issues[0]?.message ?? fallback;
  return error instanceof Error ? error.message : fallback;
}
