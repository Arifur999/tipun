import { adminCopy, type AdminCopy } from "@/copy/admin";
import { errorsCopy, type ErrorsCopy } from "@/copy/errors";
import { getCopy } from "@/lib/copy";
import type { Lang } from "@/lib/i18n";

/** What every part of the admin area needs to speak */
export interface AdminWords {
  lang: Lang;
  t: AdminCopy;
  errors: ErrorsCopy;
}

/** Some errors talk to a customer. Here they say what it means for the one who decides. */
export async function getAdminWords(): Promise<AdminWords> {
  const { lang, t } = await getCopy(adminCopy);
  return { lang, t, errors: { ...errorsCopy[lang], ...t.errors } };
}
