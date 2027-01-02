import { z } from "@/lib/zod";
import { toEnglishDigits } from "@/lib/format";
import { LANGS } from "@/lib/i18n";
import { phoneSchema } from "./phone";

/** The API checks everything again. These catch a slip before an SMS is spent on it. */
const PASSWORD_MIN = 12;
const PASSWORD_MAX = 128;

export const email = z.string().trim().max(254).pipe(z.email());
/** The one someone already has. Its rules were checked when it was made. */
export const password = z.string().min(1).max(PASSWORD_MAX);
export const newPassword = z.string().min(PASSWORD_MIN).max(PASSWORD_MAX);
/** From an SMS or from an authenticator app, which likes to write 123 456 */
export const codeSchema = z
  .string()
  .max(20)
  .transform((text) => toEnglishDigits(text).replace(/\s/g, ""))
  .pipe(z.string().regex(/^\d{6}$/));
/** One of the ten codes people keep in case they lose their phone: abcde-FGHIJ */
const backupCode = z
  .string()
  .max(20)
  .transform((text) => text.replace(/\s/g, "").replace(/^(\w{5})(\w{5})$/, "$1-$2"))
  .pipe(z.string().regex(/^[A-Za-z0-9]{5}-[A-Za-z0-9]{5}$/));
export const secondCodeSchema = z.union([codeSchema, backupCode]);

export const businessNameSchema = z
  .string()
  .trim()
  .min(2)
  .max(80)
  .regex(/^[^\p{Cc}<>]+$/u);

export const language = z.enum(LANGS);

export const signupSchema = z.object({
  kind: z.enum(["OWN_BUSINESS", "SOFTWARE_COMPANY"]),
  businessName: businessNameSchema,
  phone: phoneSchema,
  /** Left out by someone who came through Google: the API knows it from there */
  email: email.optional(),
  password: newPassword,
  acceptedTerms: z.literal(true),
  language,
});

export const signupIdSchema = z.object({ signupId: z.uuid() });
export const signupCodeSchema = z.object({ signupId: z.uuid(), code: codeSchema });
export const loginSchema = z.object({ identifier: z.string().trim().min(1).max(254), password });
export const loginCodeSchema = z.object({ code: secondCodeSchema, rememberDevice: z.boolean() });
export const languageSchema = z.object({ language });
/** What Google put in the address it sent someone back to */
export const googleBackSchema = z.object({ code: z.string().min(1).max(2000), state: z.string().min(1).max(200) });
export const emailSchema = z.object({ email });
const token = z.string().regex(/^[\w-]{10,200}$/);
export const newPasswordSchema = z.object({ token, password: newPassword });
export const tokenSchema = z.object({ token });
export const nothingSchema = z.undefined();

export type SignupInput = z.input<typeof signupSchema>;
export type SignupCodeInput = z.input<typeof signupCodeSchema>;
export type LoginInput = z.input<typeof loginSchema>;
export type LoginCodeInput = z.input<typeof loginCodeSchema>;
export type LanguageInput = z.input<typeof languageSchema>;
export type GoogleBackInput = z.input<typeof googleBackSchema>;
export type NewPasswordInput = z.input<typeof newPasswordSchema>;
