"use server";

import { attempt } from "@/lib/action";
import { replyService } from "@/services/reply.services";
import { replySchema, type ReplyInput } from "@/zod/campaign.validation";

export const replyAction = async (form: ReplyInput) => attempt(replySchema, form, replyService.answer);
