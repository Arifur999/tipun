import { z } from "@/lib/zod";
import { codeSchema, email, newPassword, password, secondCodeSchema } from "./auth.validation";
import { readAmount } from "./wallet.validation";

const MAX_LIMIT = 10_000_000;

/** What someone types for the most to spend in a day. An empty box is no limit. */
const dailyLimit = z
  .string()
  .max(30)
  .transform((text, context) => {
    if (!text.trim()) return null;
    const amount = readAmount(text);
    if (amount !== null && amount >= 1 && amount <= MAX_LIMIT) return amount;
    context.addIssue({ code: "custom" });
    return z.NEVER;
  });

export const passwordOnlySchema = z.object({ password });
export const changePasswordSchema = z.object({ password, newPassword });
export const changeEmailSchema = z.object({ email, password });
export const appCodeSchema = z.object({ code: codeSchema });
export const withCodeSchema = z.object({ password, code: secondCodeSchema });
export const limitSchema = z.object({ dailyLimit, password });

export type PasswordOnlyInput = z.input<typeof passwordOnlySchema>;
export type ChangePasswordInput = z.input<typeof changePasswordSchema>;
export type ChangeEmailInput = z.input<typeof changeEmailSchema>;
export type AppCodeInput = z.input<typeof appCodeSchema>;
export type WithCodeInput = z.input<typeof withCodeSchema>;
export type LimitInput = z.input<typeof limitSchema>;
