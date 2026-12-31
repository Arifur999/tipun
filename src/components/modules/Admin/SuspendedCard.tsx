"use client";

import { useRouter } from "next/navigation";
import { allowAction } from "@/app/[lang]/admin/customers/_action";
import { PasswordForm } from "@/components/shared/PasswordForm";
import { formatDateTime } from "@/lib/format";
import type { AdminWords } from "./adminWords";

/** Says that a customer is shut out, and lets them back in with the password. */
export function SuspendedCard({ id, since, ...words }: AdminWords & { id: string; since: string }) {
  const router = useRouter();
  const { lang, t } = words;
  return (
    <section className="card row items-start gap-x-10 gap-y-5 border-2 border-ink md:p-7">
      <div className="stack min-w-0 flex-[3_1_340px] gap-2">
        <h2 className="t2" data-focus tabIndex={-1}>
          {t.suspend.isTitle}
        </h2>
        <p>{t.suspend.isText.replace("{date}", formatDateTime(lang, since))}</p>
      </div>
      <div className="min-w-0 flex-[2_1_280px]">
        <PasswordForm
          {...words}
          submitLabel={t.suspend.allow}
          action={(read) => allowAction({ id, password: read("password") })}
          onDone={() => router.refresh()}
        />
      </div>
    </section>
  );
}
