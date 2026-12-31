"use client";

import { useRouter } from "next/navigation";
import { turnKeyAction } from "@/app/[lang]/dashboard/api-keys/_action";
import { PasswordForm } from "@/components/shared/PasswordForm";
import type { ApiKeysCopy } from "@/copy/apiKeys";
import type { ErrorsCopy } from "@/copy/errors";
import type { Lang } from "@/lib/i18n";

/** A live key that is off can spend money again once it is on, so this asks for the password. */
export function TurnOnCard({ id, ...words }: { id: string; lang: Lang; t: ApiKeysCopy; errors: ErrorsCopy }) {
  const router = useRouter();
  const { t } = words;
  return (
    <section className="card row items-start gap-x-10 gap-y-5 md:p-7">
      <div className="min-w-0 flex-[3_1_320px]">
        <h2 className="t2">{t.turnOn}</h2>
        <p className="text-muted">{t.turnOnText}</p>
      </div>
      <div className="min-w-0 flex-[2_1_280px]">
        <PasswordForm
          {...words}
          submitLabel={t.turnOn}
          action={(read) => turnKeyAction({ id, on: true, password: read("password") })}
          onDone={() => router.refresh()}
        />
      </div>
    </section>
  );
}
