"use client";

import { useRouter } from "next/navigation";
import { allowAllAction } from "@/app/[lang]/admin/_action";
import { PasswordForm } from "@/components/shared/PasswordForm";
import { formatDateTime } from "@/lib/format";
import type { AdminWords } from "./adminWords";

/** Says that no customer can send anything, and turns it on again with the password. */
export function AllStopped({ stoppedAt, ...words }: AdminWords & { stoppedAt: string }) {
  const router = useRouter();
  const { lang, t } = words;
  return (
    <section className="card row items-start gap-x-10 gap-y-5 border-2 border-ink md:p-7">
      <div className="stack min-w-0 flex-[3_1_340px] gap-2">
        <h2 className="t2" data-focus tabIndex={-1}>
          {t.today.stopped}
        </h2>
        <p>{t.today.stoppedText.replace("{date}", formatDateTime(lang, stoppedAt))}</p>
      </div>
      <div className="min-w-0 flex-[2_1_280px]">
        <PasswordForm
          {...words}
          submitLabel={t.today.allow}
          action={(read) => allowAllAction({ password: read("password") })}
          onDone={() => router.refresh()}
        />
      </div>
    </section>
  );
}
