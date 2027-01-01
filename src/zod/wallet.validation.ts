import { z } from "@/lib/zod";
import { toEnglishDigits } from "@/lib/format";
import { LANGS } from "@/lib/i18n";
import { METHODS } from "@/types/wallet.types";
import { password } from "./auth.validation";

/** An amount as someone types it, "১,০০০.৫০" or "0.2875", as the API reads it. The API checks how large it may be. */
export const amount = (digitsAfter: number) =>
  z
    .string()
    .max(30)
    .transform((text) => toEnglishDigits(text).replace(/[\s,৳]/g, ""))
    .pipe(z.string().regex(new RegExp(`^\\d{1,7}(\\.\\d{1,${digitsAfter}})?$`)));
export const taka = amount(2).refine((value) => Number(value) > 0);

/** What someone types for an amount: "১,০০০", "1000" or "1 000". Anything else is not a number. */
export function readAmount(text: string) {
  const digits = toEnglishDigits(text).replace(/[\s,৳]/g, "");
  return /^\d{1,7}$/.test(digits) ? Number(digits) : null;
}

/** The API knows the smallest and largest amount and checks them again. */
export const rechargeSchema = z.object({ amount: z.number().int().positive(), method: z.enum(METHODS), language: z.enum(LANGS) });
export const testPaymentSchema = z.object({ id: z.uuid(), state: z.enum(["PAID", "CANCELLED"]) });

/** Whole taka, or null for an empty box. The API knows how high it may be. */
export const wholeTakaOrNone = (max: number) =>
  z
    .string()
    .max(30)
    .transform((text, context) => {
      if (!text.trim()) return null;
      const typed = readAmount(text);
      if (typed !== null && typed >= 1 && typed <= max) return typed;
      context.addIssue({ code: "custom" });
      return z.NEVER;
    });
export const MAX_LOW_BALANCE = 100_000;
export const lowBalanceSchema = z.object({ amount: wholeTakaOrNone(MAX_LOW_BALANCE) });

/** The API knows how much can go back. */
export const payoutSchema = z.object({ amount: taka, password });

export type RechargeInput = z.input<typeof rechargeSchema>;
export type LowBalanceInput = z.input<typeof lowBalanceSchema>;
export type PayoutInput = z.input<typeof payoutSchema>;
export type TestPaymentInput = z.input<typeof testPaymentSchema>;
