import Link from "next/link";
import { turnKeyAction } from "@/app/[lang]/dashboard/api-keys/_action";
import { ActionButton } from "@/components/shared/ActionButton";
import { ConfirmButton } from "@/components/shared/ConfirmButton";
import { apiKeysCopy } from "@/copy/apiKeys";
import { errorsCopy } from "@/copy/errors";
import { getCopy } from "@/lib/copy";
import { localHref } from "@/lib/i18n";
import type { ApiKey } from "@/types/apikey.types";

/** Turns a key off, after asking once, or on again. A live one goes on again on its own page, with the password. */
export async function KeySwitch({ apiKey: { id, name, kind, enabled } }: { apiKey: ApiKey }) {
  const { lang, t } = await getCopy(apiKeysCopy);
  const shared = { lang, errors: errorsCopy[lang], about: name, action: turnKeyAction.bind(null, { id, on: !enabled }) };
  if (enabled) return <ConfirmButton {...shared} label={t.turnOff} sure={t.turnOffSure} no={t.no} />;
  if (kind === "TEST") return <ActionButton {...shared} label={t.turnOn} />;
  return (
    <Link href={localHref(lang, `/dashboard/api-keys/${id}`)} className="btn btn-white" prefetch={false} aria-label={`${t.turnOn}: ${name}`}>
      {t.turnOn}
    </Link>
  );
}
