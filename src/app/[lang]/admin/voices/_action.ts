"use server";

import { attempt } from "@/lib/action";
import { adminService } from "@/services/admin.services";
import { reasonSchema, type ReasonInput } from "@/zod/admin.validation";
import { idSchema, type IdInput } from "@/zod/id";

export const approveVoiceAction = async (voice: IdInput) => attempt(idSchema, voice, adminService.approveVoice);
export const refuseVoiceAction = async (form: ReasonInput) => attempt(reasonSchema, form, adminService.refuseVoice);
