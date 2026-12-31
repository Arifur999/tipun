import { z } from "@/lib/zod";
import { toEnglishDigits } from "@/lib/format";
import { LANGS } from "@/lib/i18n";

/** The API checks everything again. These catch a slip before an SMS is spent on it. */
const PASSWORD_MIN = 12;
const PASSWORD_MAX = 128;

const phone = z
  .string()
  .transform((value) => toEnglishDigits(value).replace(/[\s()-]/g, ""))
  .pipe(z.string().regex(/^(\+?88)?01[3-9]\d{8}$/));
const email = z.string().trim().max(254).pipe(z.email());
const newPassword = z.string().min(PASSWORD_MIN).max(PASSWORD_MAX);
const code = z.string().regex(/^\d{6}$/);

export const signupSchema = z.object({
  kind: z.enum(["OWN_BUSINESS", "SOFTWARE_COMPANY"]),
  businessName: z
    .string()
    .trim()
    .min(2)
    .max(80)
    .regex(/^[^\p{Cc}<>]+$/u),
  phone,
  email,
  password: newPassword,
  acceptedTerms: z.literal(true),
  language: z.enum(LANGS),
});

export const signupIdSchema = z.object({ signupId: z.uuid() });
export const signupCodeSchema = z.object({ signupId: z.uuid(), code });
export const loginSchema = z.object({ identifier: z.string().trim().min(1).max(254), password: z.string().min(1).max(PASSWORD_MAX) });
export const loginCodeSchema = z.object({ code, rememberDevice: z.boolean() });
export const emailSchema = z.object({ email });
export const newPasswordSchema = z.object({ token: z.string().max(200), password: newPassword });
export const tokenSchema = z.object({ token: z.string().max(200) });
export const nothingSchema = z.undefined();

export type SignupInput = z.input<typeof signupSchema>;
export type SignupCodeInput = z.input<typeof signupCodeSchema>;
export type LoginInput = z.input<typeof loginSchema>;
export type LoginCodeInput = z.input<typeof loginCodeSchema>;
export type NewPasswordInput = z.input<typeof newPasswordSchema>;
