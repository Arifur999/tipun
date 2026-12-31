"use server";

import { attempt, fieldsOf } from "@/lib/action";
import { voiceService } from "@/services/voice.services";
import { idSchema, type IdInput } from "@/zod/id";
import { voiceSchema } from "@/zod/voice.validation";

/** A file travels only inside FormData */
export const addVoiceAction = async (form: FormData) => attempt(voiceSchema, fieldsOf(form), voiceService.add);
export const deleteVoiceAction = async (voice: IdInput) => attempt(idSchema, voice, voiceService.remove);
