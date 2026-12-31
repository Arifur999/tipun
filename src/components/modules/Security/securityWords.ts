import type { ErrorsCopy } from "@/copy/errors";
import type { SecurityCopy } from "@/copy/security";
import type { Lang } from "@/lib/i18n";

/** What every part of the security page needs to speak */
export interface SecurityWords {
  lang: Lang;
  t: SecurityCopy;
  errors: ErrorsCopy;
}
