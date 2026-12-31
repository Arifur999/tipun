import type { ErrorsCopy } from "@/copy/errors";
import { formatNumber } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import type { Failure } from "@/types/api.types";

/** What went wrong, in words, with how long to wait when that is known. */
export function failureText(lang: Lang, errors: ErrorsCopy, failure: Failure) {
  const minutes = Math.max(1, Math.ceil((failure.retryAfter ?? 0) / 60));
  return errors[failure.code].replace("{minutes}", formatNumber(lang, minutes));
}
