import { turnKeyAction } from "@/app/[lang]/dashboard/api-keys/_action";
import { ActionButton } from "@/components/shared/ActionButton";
import { ConfirmButton } from "@/components/shared/ConfirmButton";
import { apiKeysCopy } from "@/copy/apiKeys";
import { errorsCopy } from "@/copy/errors";
import { getCopy } from "@/lib/copy";
import type { ApiKey } from "@/types/apikey.types";

/** Turns a key off, after asking once, or on again. */
export async function KeySwitch({ apiKey: { id, name, enabled } }: { apiKey: ApiKey }) {
  const { lang, t } = await getCopy(apiKeysCopy);
  const shared = { lang, errors: errorsCopy[lang], about: name, action: turnKeyAction.bind(null, { id, on: !enabled }) };
  return enabled ? <ConfirmButton {...shared} label={t.turnOff} sure={t.turnOffSure} no={t.no} /> : <ActionButton {...shared} label={t.turnOn} />;
}
