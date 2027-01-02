import { readTimeField } from "@/lib/dhakaTime";
import { z } from "@/lib/zod";
import { password } from "./auth.validation";

export const MAX_TITLE = 100;
export const MAX_NEWS = 1000;

const title = z
  .string()
  .trim()
  .min(3)
  .max(MAX_TITLE)
  .regex(/^\P{Cc}*$/u);
/** A browser sends line breaks as two characters */
const text = z
  .string()
  .transform((value) => value.replace(/\r\n?/g, "\n").trim())
  .pipe(
    z
      .string()
      .min(3)
      .max(MAX_NEWS)
      .regex(/^(?:\P{Cc}|\n)*$/u),
  );
const words = z.object({ title, text });
const isEmpty = (value: { title: string; text: string }) => !value.title.trim() && !value.text.trim();

/** `id` is made once per form, so pressing twice makes one notice. English is for both boxes or for none. */
export const newsSchema = z.object({
  id: z.uuid(),
  bn: words,
  en: z.union([
    z
      .object({ title: z.string(), text: z.string() })
      .refine(isEmpty)
      .transform(() => null),
    words,
  ]),
  /** What the time field says. Empty means until someone ends it. */
  endsAt: z
    .string()
    .transform((value) => (value ? readTimeField(value) : ""))
    .pipe(z.string())
    .transform((time) => time || null),
  byMail: z.boolean(),
  password,
});
export type NewsInput = z.input<typeof newsSchema>;
