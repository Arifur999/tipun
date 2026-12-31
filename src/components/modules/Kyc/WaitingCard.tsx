import { takeBackAction } from "@/app/[lang]/dashboard/kyc/_action";
import { ActionButton } from "@/components/shared/ActionButton";
import type { ErrorsCopy } from "@/copy/errors";
import type { KycCopy } from "@/copy/kyc";
import type { Lang } from "@/lib/i18n";
import type { KycStep } from "@/types/kyc.types";

/** A step we still have to look at. Until then the customer may take it back. */
export function WaitingCard({ lang, t, errors, step }: { lang: Lang; t: KycCopy; errors: ErrorsCopy; step: KycStep }) {
  return (
    <section className="card stack items-start gap-3 md:p-7">
      <h2 className="t2">{t.waiting[step]}</h2>
      <p>{t.waiting.text}</p>
      <ActionButton lang={lang} errors={errors} label={t.waiting.change} about={t.waiting[step]} action={takeBackAction.bind(null, { step })} />
    </section>
  );
}
