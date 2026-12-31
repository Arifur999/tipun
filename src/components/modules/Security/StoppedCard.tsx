"use client";

import { useRouter } from "next/navigation";
import { allowSendingAction } from "@/app/[lang]/dashboard/security/_action";
import { PasswordForm } from "@/components/shared/PasswordForm";
import { formatDateTime } from "@/lib/format";
import type { SecurityWords } from "./securityWords";

/** Says that nothing goes out, and turns it on again with the password. */
export function StoppedCard({ stoppedAt, ...words }: SecurityWords & { stoppedAt: string }) {
  const router = useRouter();
  const { lang, t } = words;
  return (
    <section className="card row items-start gap-x-10 gap-y-5 border-2 border-ink md:p-7">
      <div className="stack min-w-0 flex-[3_1_340px] gap-2">
        <h2 className="t2" data-focus tabIndex={-1}>
          {t.sending.title}
        </h2>
        <p>{t.sending.since.replace("{date}", formatDateTime(lang, stoppedAt))}</p>
        <p className="text-muted">{t.sending.left}</p>
      </div>
      <div className="min-w-0 flex-[2_1_280px]">
        <PasswordForm
          {...words}
          submitLabel={t.sending.allow}
          action={(read) => allowSendingAction({ password: read("password") })}
          onDone={() => router.refresh()}
        />
      </div>
    </section>
  );
}
