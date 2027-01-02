import { QUICK_STARTS, startOf } from "@/lib/dhakaTime";
import { z } from "@/lib/zod";
import { CALL_AFTER } from "@/types/campaign.types";

export const MAX_TEXT = 600;

export const campaignSchema = z.object({
  /** A draft that is saved again */
  id: z.uuid().optional(),
  listId: z.uuid(),
  text: z.string().trim().min(1).max(MAX_TEXT),
  /** Under the name of the business in place of our number */
  asBrand: z.boolean(),
  /** Empty means now */
  startAt: z.union([z.enum(QUICK_STARTS).transform((quick) => startOf(quick)), z.iso.datetime()]).nullable(),
  /** Without it nobody is called */
  call: z.object({ voiceId: z.uuid(), after: z.literal(CALL_AFTER) }).nullable(),
});
/** What the customer saw and agreed to: the whole cost, how much of it is the monthly fee, and when the draft was saved */
export const startSchema = z.object({ id: z.uuid(), maxCost: z.string().max(20), fee: z.string().max(20), savedAt: z.iso.datetime() });
export const moveSchema = z.object({ id: z.uuid(), to: z.enum(["PAUSED", "ACTIVE"]) });
export const replySchema = z.object({ code: z.string().regex(/^[A-Za-z0-9]{10}$/), answer: z.enum(["CONFIRMED", "CANCELLED", "STOP", "ALLOW"]) });

export type CampaignInput = z.input<typeof campaignSchema>;
export type CampaignDraft = z.output<typeof campaignSchema>;
export type StartInput = z.input<typeof startSchema>;
export type MoveInput = z.input<typeof moveSchema>;
export type ReplyInput = z.input<typeof replySchema>;
