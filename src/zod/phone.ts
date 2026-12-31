import { toEnglishDigits } from "@/lib/format";
import { z } from "@/lib/zod";

/** A Bangladeshi mobile number, typed with or without +88, spaces, dashes or Bangla digits. */
export const phoneSchema = z
  .string()
  .max(30)
  .transform((value) => toEnglishDigits(value).replace(/[\s()-]/g, ""))
  .pipe(z.string().regex(/^(\+?88)?01[3-9]\d{8}$/));
