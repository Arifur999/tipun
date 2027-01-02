import { LANGS } from "@/lib/i18n";
import { z } from "@/lib/zod";
import { email, newPassword, password, tokenSchema } from "./auth.validation";
import { idSchema } from "./id";
import { phoneSchema } from "./phone";

export const MAX_MEMBER_NAME = 60;

export const inviteSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2)
    .max(MAX_MEMBER_NAME)
    .regex(/^[^\p{Cc}<>]+$/u),
  phone: phoneSchema,
  maySend: z.boolean(),
  password,
});
export const allowMemberSchema = idSchema.extend({ password });
export const joinSchema = tokenSchema.extend({ email, password: newPassword, acceptedTerms: z.literal(true), language: z.enum(LANGS) });

export type InviteInput = z.input<typeof inviteSchema>;
export type AllowMemberInput = z.input<typeof allowMemberSchema>;
