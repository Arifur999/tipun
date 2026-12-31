import { toEnglishDigits } from "@/lib/format";
import { z } from "@/lib/zod";
import { KYC_FILES, KYC_STEPS } from "@/types/kyc.types";

/** 2.5 MB, like the API and the words in copy/kyc.ts. A request to our server may have 3 MB, so there is room for the rest of it. */
export const MAX_FILE = 2.5 * 1024 * 1024;
export const FILE_TYPES = ["image/jpeg", "image/png", "application/pdf"];
export const MAX_SENDER = 11;

const name = z
  .string()
  .trim()
  .min(2)
  .max(80)
  .regex(/^[^\p{Cc}<>]+$/u);

export const kycFileSchema = z.object({
  step: z.enum(KYC_STEPS),
  kind: z.enum(KYC_FILES),
  file: z.instanceof(File).refine(({ size, type }) => size > 0 && size <= MAX_FILE && FILE_TYPES.includes(type)),
});

export const identitySchema = z.object({
  ownerName: name,
  /** 10, 13 or 17 digits, depending on how old the card is */
  nid: z
    .string()
    .max(40)
    .transform((value) => toEnglishDigits(value).replace(/[\s-]/g, ""))
    .refine((value) => /^(\d{10}|\d{13}|\d{17})$/.test(value)),
});

/** The name phones show in place of a number. May stay empty. Phone networks take only English letters and digits. */
export const senderName = z
  .string()
  .trim()
  .refine((value) => value === "" || /^(?=.*[A-Za-z])[A-Za-z0-9 ]{3,11}$/.test(value));

export const papersSchema = z.object({ businessName: name, senderName });

export const kycStepSchema = z.object({ step: z.enum(KYC_STEPS) });

export type IdentityInput = z.input<typeof identitySchema>;
export type PapersInput = z.input<typeof papersSchema>;
export type KycStepInput = z.input<typeof kycStepSchema>;
