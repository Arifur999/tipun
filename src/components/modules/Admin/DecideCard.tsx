"use client";

import { useRouter } from "next/navigation";
import { decideAction } from "@/app/[lang]/admin/kyc/_action";
import { ConfirmButton } from "@/components/shared/ConfirmButton";
import { localHref } from "@/lib/i18n";
import type { AdminWords } from "./adminWords";
import { ReasonForm } from "./ReasonForm";

/** Approve, or send back with a reason. The decision counts only for the papers that were on this page. */
export function DecideCard({ id, submittedAt, ...words }: AdminWords & { id: string; submittedAt: string }) {
  const router = useRouter();
  const { lang, t, errors } = words;
  const list = localHref(lang, "/admin/kyc");
  return (
    <section className="card row items-start gap-x-12 gap-y-6 md:p-7">
      <div className="stack min-w-0 flex-[2_1_240px] items-start gap-4">
        <h2 className="t2">{t.kyc.decide}</h2>
        <ConfirmButton
          lang={lang}
          errors={errors}
          label={t.kyc.approve}
          sure={t.kyc.approveSure}
          no={t.no}
          action={decideAction.bind(null, { id, submittedAt, reason: null })}
          goTo={list}
        />
      </div>
      <div className="min-w-0 flex-[3_1_320px]">
        <ReasonForm
          {...words}
          label={t.kyc.reason}
          hint={t.kyc.reasonHint}
          submitLabel={t.kyc.sendBack}
          action={(reason) => decideAction({ id, submittedAt, reason })}
          onDone={() => router.push(list)}
        />
      </div>
    </section>
  );
}
