"use server";

import { attempt } from "@/lib/action";
import { adminService } from "@/services/admin.services";
import { refuseSchema, type RefuseInput } from "@/zod/admin.validation";
import { idSchema, type IdInput } from "@/zod/id";

export const approveVoiceAction = async (voice: IdInput) => attempt(idSchema, voice, adminService.approveVoice);
export const refuseVoiceAction = async (form: RefuseInput) => attempt(refuseSchema, form, adminService.refuseVoice);
