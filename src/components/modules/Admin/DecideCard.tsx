"use client";

import { useRouter } from "next/navigation";
import { approvePapersAction, sendBackPapersAction } from "@/app/[lang]/admin/kyc/_action";
import { PasswordForm } from "@/components/shared/PasswordForm";
import { localHref } from "@/lib/i18n";
import type { AdminWords } from "./adminWords";
import { ReasonForm } from "./ReasonForm";

/** Approve with the password, or send back with a reason. The decision counts only for the papers that were on this page. */
export function DecideCard({ id, submittedAt, ...words }: AdminWords & { id: string; submittedAt: string }) {
  const router = useRouter();
  const { lang, t } = words;
  const toList = () => router.push(localHref(lang, "/admin/kyc"));
  return (
    <section className="card row items-start gap-x-12 gap-y-6 md:p-7">
      <div className="stack min-w-0 flex-[2_1_260px] gap-4">
        <h2 className="t2">{t.kyc.decide}</h2>
        <PasswordForm
          {...words}
          submitLabel={t.kyc.approve}
          action={(read) => approvePapersAction({ id, submittedAt, password: read("password") })}
          onDone={toList}
        />
      </div>
      <div className="min-w-0 flex-[3_1_320px]">
        <ReasonForm
          {...words}
          label={t.kyc.reason}
          hint={t.kyc.reasonHint}
          submitLabel={t.kyc.sendBack}
          action={(reason) => sendBackPapersAction({ id, submittedAt, reason })}
          onDone={toList}
        />
      </div>
    </section>
  );
}
