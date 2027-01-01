import { removeKeyAction } from "@/app/[lang]/dashboard/api-keys/_action";
import { ConfirmButton } from "@/components/shared/ConfirmButton";
import { apiKeysCopy } from "@/copy/apiKeys";
import { errorsCopy } from "@/copy/errors";
import { getCopy } from "@/lib/copy";
import { localHref } from "@/lib/i18n";
import type { ApiKey } from "@/types/apikey.types";

/** Only for a key that is off, so nobody removes one that a shop still uses by a slip of the hand. */
export async function RemoveKeyCard({ apiKey: { id, name } }: { apiKey: ApiKey }) {
  const { lang, t } = await getCopy(apiKeysCopy);
  return (
    <section className="card row justify-between gap-x-10 gap-y-4 md:p-7">
      <div className="min-w-0 flex-[1_1_320px]">
        <h2 className="t2">{t.remove.title}</h2>
        <p className="text-muted">{t.remove.text}</p>
      </div>
      <ConfirmButton
        {...{ lang, errors: errorsCopy[lang], about: name }}
        label={t.remove.label}
        sure={t.remove.sure}
        no={t.no}
        action={removeKeyAction.bind(null, { id })}
        goTo={localHref(lang, "/dashboard/api-keys")}
      />
    </section>
  );
}
