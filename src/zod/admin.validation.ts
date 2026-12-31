import { toEnglishDigits } from "@/lib/format";
import { z } from "@/lib/zod";
import { RULES } from "@/types/admin.types";
import { KYC_FILES } from "@/types/kyc.types";
import { password } from "./auth.validation";

/** An amount as someone types it, "১,০০০.৫০" or "0.2875", as the API reads it. The API checks how large it may be. */
const amount = (digitsAfter: number) =>
  z
    .string()
    .max(30)
    .transform((text) => toEnglishDigits(text).replace(/[\s,৳]/g, ""))
    .pipe(z.string().regex(new RegExp(`^\\d{1,7}(\\.\\d{1,${digitsAfter}})?$`)));
const taka = amount(2).refine((value) => Number(value) > 0);

export const MAX_REASON = 200;
const reason = z
  .string()
  .trim()
  .min(3)
  .max(MAX_REASON)
  .regex(/^\P{Cc}*$/u);

const id = z.uuid();

export const reasonSchema = z.object({ id, reason });
export const withPasswordSchema = z.object({ id, password });
export const paperSchema = z.object({ id, kind: z.enum(KYC_FILES) });
/** The time says which papers were looked at. An empty reason approves. */
export const decideSchema = z.object({ id, submittedAt: z.iso.datetime(), reason: reason.nullable() });
export const acceptSchema = z.object({
  id,
  bank: z
    .object({
      amount: taka,
      reference: z
        .string()
        .trim()
        .min(4)
        .max(60)
        .regex(/^[\w\-./ ]+$/)
        .refine((reference) => reference.replace(/[^a-z0-9]/gi, "").length >= 4),
    })
    .nullable(),
  password,
});
/** `form` is made once per form, so pressing twice moves the money once. */
export const balanceSchema = z.object({ id, form: z.uuid(), way: z.enum(["ADD", "TAKE"]), amount: taka, reason, password });
/** An empty box goes back to the usual price. */
export const ownPriceSchema = z.object({
  id,
  smsPrice: z
    .string()
    .trim()
    .transform((text) => text || null)
    .pipe(taka.nullable()),
  password,
});
const rate = z.object({ buy: amount(4), sell: taka }).refine(({ buy, sell }) => Number(sell) >= Number(buy), { path: ["sell"] });
export const pricesSchema = z.object({ SMS: rate, CALL_MINUTE: rate, password });
export const rulesSchema = z.object({ off: z.array(z.enum(RULES)), password });

export type ReasonInput = z.input<typeof reasonSchema>;
export type WithPasswordInput = z.input<typeof withPasswordSchema>;
export type DecideInput = z.input<typeof decideSchema>;
export type AcceptInput = z.input<typeof acceptSchema>;
export type BalanceInput = z.input<typeof balanceSchema>;
export type OwnPriceInput = z.input<typeof ownPriceSchema>;
export type PricesInput = z.input<typeof pricesSchema>;
export type RulesInput = z.input<typeof rulesSchema>;
