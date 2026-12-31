import "server-only";
import { ApiError } from "@/lib/httpClient";
import { logger } from "@/lib/logger";
import type { z } from "@/lib/zod";
import type { ActionResult } from "@/types/api.types";

/** What is in a form with a file. Anyone can call an action with something else, and that is only an empty form then. */
export const fieldsOf = (form: unknown) => (form instanceof FormData ? Object.fromEntries(form) : {});

/** Checks what the browser sent, then calls the API with it. Any failure comes back as a reason the page can put into words. */
export async function attempt<S extends z.ZodType, T>(schema: S, input: unknown, run: (data: z.output<S>) => Promise<T>): Promise<ActionResult<T>> {
  const parsed = schema.safeParse(input);
  if (!parsed.success) return { success: false, code: "VALIDATION_FAILED", fields: parsed.error.issues.map((issue) => issue.path.join(".")) };
  try {
    return { success: true, data: await run(parsed.data) };
  } catch (error) {
    if (error instanceof ApiError) return { success: false, code: error.code, ...error.details };
    logger.error("Action failed", error);
    return { success: false, code: "SOMETHING_WRONG" };
  }
}
