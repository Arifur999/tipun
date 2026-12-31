import { readTimeField } from "@/lib/dhakaTime";
import { toEnglishDigits } from "@/lib/format";
import { hasPlace } from "@/lib/smsText";
import { z } from "@/lib/zod";
import { DISTRICTS } from "@/types/area.types";
import { MAX_TEXT } from "./campaign.validation";

export const MAX_PLACES = 200;
export const MAX_NOTE = 300;

const line = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .regex(/^\P{Cc}*$/u);

const about = {
  district: z.enum(DISTRICTS),
  places: line(MAX_PLACES),
  /** As someone types it: ৫,০০০ or 5000 */
  people: z
    .string()
    .max(20)
    .transform((text) => Number(toEnglishDigits(text).replace(/[\s,]/g, "") || NaN))
    .pipe(z.int().min(100).max(1_000_000)),
  /** What the time field says. Empty means as soon as possible. */
  startAt: z
    .string()
    .transform((value) => (value ? readTimeField(value) : ""))
    .pipe(z.string())
    .transform((time) => time || null),
  note: line(MAX_NOTE),
};

export const areaSchema = z.discriminatedUnion("channel", [
  z.object({
    channel: z.literal("SMS"),
    text: z
      .string()
      .trim()
      .min(1)
      .max(MAX_TEXT)
      .refine((text) => !hasPlace(text)),
    ...about,
  }),
  z.object({ channel: z.literal("CALL"), voiceId: z.uuid(), ...about }),
]);
/** What was on the screen, so nobody says yes to a price they did not see. */
export const acceptAreaSchema = z.object({ id: z.uuid(), people: z.int(), total: z.string().max(20) });

export type AreaInput = z.input<typeof areaSchema>;
export type AcceptAreaInput = z.input<typeof acceptAreaSchema>;
