import { z } from "@/lib/zod";

/** A call costs one minute at most, so there has to be time left to press a key. */
export const MAX_SECONDS = 45;
export const MIN_SECONDS = 2;
export const MAX_VOICE_NAME = 40;

/** 45 seconds of phone sound are 720 kB */
const MAX_FILE = 800 * 1024;

export const voiceSchema = z.object({
  /** Developers type this name into their code, so it has to be easy to type over. */
  name: z
    .string()
    .transform((value) => value.trim().replace(/ {2,}/g, " "))
    .refine((value) => /^[\p{L}\p{N}][\p{L}\p{M}\p{N} _-]{1,39}$/u.test(value)),
  file: z.instanceof(File).refine(({ size, type }) => size > 0 && size <= MAX_FILE && type === "audio/wav"),
});
