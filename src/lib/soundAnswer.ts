import "server-only";
import { askedHere } from "@/lib/askedHere";
import { ApiError, type httpClient } from "@/lib/httpClient";
import { isLang } from "@/lib/i18n";
import { logger } from "@/lib/logger";
import { idSchema, type IdInput } from "@/zod/id";

const HEADERS = {
  "Content-Type": "audio/wav",
  "Cache-Control": "no-store",
  "Cross-Origin-Resource-Policy": "same-origin",
  "X-Content-Type-Options": "nosniff",
};
const refuse = (status: number) => new Response(null, { status, headers: { "Cache-Control": "no-store" } });

/** Passes on a recording. The API checks who asks. */
export async function answerSound(
  request: Request,
  params: Promise<IdInput & { lang: string }>,
  load: (voice: IdInput) => ReturnType<typeof httpClient.getFile>,
) {
  if (!askedHere(request)) return refuse(403);
  const { lang, id } = await params;
  const voice = idSchema.safeParse({ id });
  // The proxy does not look at every address, so /images/dashboard/... comes here too
  if (!isLang(lang) || !voice.success) return refuse(404);
  try {
    return new Response((await load(voice.data)).body, { headers: HEADERS });
  } catch (error) {
    if (error instanceof ApiError) return refuse(404);
    logger.error("A recording could not be passed on", error);
    return refuse(502);
  }
}
