import { toEnglishDigits } from "@/lib/format";
import { z } from "@/lib/zod";
import { LOG_TABS, RULES } from "@/types/admin.types";
import { KYC_FILES } from "@/types/kyc.types";
import { businessNameSchema, email, password } from "./auth.validation";
import { senderName } from "./kyc.validation";
import { phoneSchema } from "./phone";
import { amount, payoutSchema, taka } from "./wallet.validation";

export const MAX_REASON = 200;
const reason = z
  .string()
  .trim()
  .min(3)
  .max(MAX_REASON)
  .regex(/^\P{Cc}*$/u);

const id = z.uuid();

export const reasonSchema = z.object({ id, reason });
/** Harmful makes the SMS about it a warning, and puts the customer on the page with suspicious accounts. */
export const refuseSchema = reasonSchema.extend({ harmful: z.boolean() });
const seenAt = z.iso.datetime();
/** The time says what was on the screen, so a try that came in meanwhile stays open. */
export const fineSchema = z.object({ id, seenAt, password });
export const warnSchema = z.object({ id, seenAt, reason, password });
export const withPasswordSchema = z.object({ id, password });
export const paperSchema = z.object({ id, kind: z.enum(KYC_FILES) });
/** The time says which papers were looked at. */
export const approvePapersSchema = z.object({ id, submittedAt: seenAt, password });
export const sendBackPapersSchema = z.object({ id, submittedAt: seenAt, reason });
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
/** Exactly as the API wrote it down */
export const forgetLinkSchema = z.object({ id, link: z.string().min(1).max(2000) });
export const askPayoutSchema = payoutSchema.extend({ id });
/** How the money really went back. An empty fee is none. */
export const sendPayoutSchema = z.object({
  id,
  fee: z
    .string()
    .transform((text) => text.trim() || "0")
    .pipe(amount(2)),
  reference: z
    .string()
    .trim()
    .min(2)
    .max(60)
    .regex(/^[\w\-./ ]+$/),
  password,
});
export const closeSchema = z.object({ id, reason, password });
export const nameSchema = z.object({ id, name: businessNameSchema, password });
/** The reason says how we made sure who it is. */
export const changePhoneSchema = z.object({ id, phone: phoneSchema, reason, password });
export const changeEmailSchema = z.object({ id, email, reason, password });
/** `form` is made once per form, so pressing twice moves the money once. */
export const balanceSchema = z.object({ id, form: z.uuid(), way: z.enum(["ADD", "TAKE"]), amount: taka, reason, password });
/** An empty box goes back to the usual price, and is no monthly fee. */
const ownPrice = z
  .string()
  .trim()
  .transform((text) => text || null)
  .pipe(taka.nullable());
export const ownPricesSchema = z.object({ id, SMS: ownPrice, BRAND_SMS: ownPrice, CALL_MINUTE: ownPrice, monthFee: ownPrice, password });
/** Without a customer it is the log of everyone. */
export const logSchema = z.object({ tab: z.enum(LOG_TABS), customer: z.union([z.uuid(), z.literal("")]) });
/** A number of people as someone types it: ৪,০০০ or 4000 */
const peopleFrom = (min: number) =>
  z
    .string()
    .max(20)
    .transform((text) => Number(toEnglishDigits(text).replace(/[\s,]/g, "") || NaN))
    .pipe(z.int().min(min).max(1_000_000));
/** An empty note is none. */
const note = z
  .string()
  .trim()
  .transform((text) => text || null)
  .pipe(reason.nullable());
export const offerAreaSchema = z
  .object({ id, people: peopleFrom(1), total: taka, cost: amount(2), note, password })
  .refine(({ total, cost }) => Number(total) >= Number(cost), { path: ["total"] });
export const finishAreaSchema = z.object({ id, reached: peopleFrom(0), password });
/** An empty box takes the name away. */
export const senderSchema = z.object({ id, senderName, password });
const rate = z.object({ buy: amount(4), sell: taka }).refine(({ buy, sell }) => Number(sell) >= Number(buy), { path: ["sell"] });
export const pricesSchema = z.object({ SMS: rate, BRAND_SMS: rate, CALL_MINUTE: rate, password });
export const rulesSchema = z.object({ off: z.array(z.enum(RULES)), password });

export type ReasonInput = z.input<typeof reasonSchema>;
export type RefuseInput = z.input<typeof refuseSchema>;
export type FineInput = z.input<typeof fineSchema>;
export type WarnInput = z.input<typeof warnSchema>;
export type WithPasswordInput = z.input<typeof withPasswordSchema>;
export type ApprovePapersInput = z.input<typeof approvePapersSchema>;
export type SendBackPapersInput = z.input<typeof sendBackPapersSchema>;
export type AcceptInput = z.input<typeof acceptSchema>;
export type ForgetLinkInput = z.input<typeof forgetLinkSchema>;
export type AskPayoutInput = z.input<typeof askPayoutSchema>;
export type SendPayoutInput = z.input<typeof sendPayoutSchema>;
export type NameInput = z.input<typeof nameSchema>;
export type ChangeEmailInput = z.input<typeof changeEmailSchema>;
export type ChangePhoneInput = z.input<typeof changePhoneSchema>;
export type CloseInput = z.input<typeof closeSchema>;
export type BalanceInput = z.input<typeof balanceSchema>;
export type OwnPricesInput = z.input<typeof ownPricesSchema>;
export type LogInput = z.input<typeof logSchema>;
export type SenderInput = z.input<typeof senderSchema>;
export type OfferAreaInput = z.input<typeof offerAreaSchema>;
export type FinishAreaInput = z.input<typeof finishAreaSchema>;
export type PricesInput = z.input<typeof pricesSchema>;
export type RulesInput = z.input<typeof rulesSchema>;
