import { z } from "@/lib/zod";
import { toEnglishDigits } from "@/lib/format";
import { LANGS } from "@/lib/i18n";
import { METHODS } from "@/types/wallet.types";

/** What someone types for an amount: "১,০০০", "1000" or "1 000". Anything else is not a number. */
export function readAmount(text: string) {
  const digits = toEnglishDigits(text).replace(/[\s,৳]/g, "");
  return /^\d{1,7}$/.test(digits) ? Number(digits) : null;
}

/** The API knows the smallest and largest amount and checks them again. */
export const rechargeSchema = z.object({ amount: z.number().int().positive(), method: z.enum(METHODS), language: z.enum(LANGS) });
export const testPaymentSchema = z.object({ id: z.uuid(), state: z.enum(["PAID", "CANCELLED"]) });

export type RechargeInput = z.input<typeof rechargeSchema>;
export type TestPaymentInput = z.input<typeof testPaymentSchema>;
