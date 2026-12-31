"use client";

import { useRouter } from "next/navigation";
import type { MouseEvent } from "react";
import { replyAction } from "@/app/[lang]/r/[code]/_action";
import type { ErrorsCopy } from "@/copy/errors";
import type { ReplyCopy } from "@/copy/reply";
import { useSubmit } from "@/hooks/useSubmit";
import { isSecondClick } from "@/lib/doubleClick";
import { failureText } from "@/lib/failureText";
import type { Lang } from "@/lib/i18n";
import type { ReplyPage } from "@/types/campaign.types";
import type { ReplyInput } from "@/zod/campaign.validation";

interface ReplyFormProps {
  lang: Lang;
  t: ReplyCopy;
  errors: ErrorsCopy;
  code: string;
  page: ReplyPage;
}

/** Yes, no, and a way to stop these SMS. Someone may change their answer. */
export function ReplyForm({ lang, t, errors, code, page }: ReplyFormProps) {
  const router = useRouter();
  const { pending, failure, submit } = useSubmit();
  const answer = (choice: ReplyInput["answer"]) => (event: MouseEvent) =>
    !isSecondClick(event) &&
    submit(
      () => replyAction({ code, answer: choice }),
      () => router.refresh(),
    );

  return (
    <>
      <div role="status">
        <h2 className="t2">{page.reply ? t[page.reply] : t.ask}</h2>
        {page.reply && <p className="text-muted">{t.told.replace("{business}", () => page.business)}</p>}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <button type="button" className="btn btn-big btn-black" aria-pressed={page.reply === "CONFIRMED"} aria-disabled={pending} onClick={answer("CONFIRMED")}>
          {t.yes}
        </button>
        <button type="button" className="btn btn-big btn-line" aria-pressed={page.reply === "CANCELLED"} aria-disabled={pending} onClick={answer("CANCELLED")}>
          {t.no}
        </button>
      </div>
      {failure && (
        <p role="alert" className="font-medium">
          {failureText(lang, errors, failure)}
        </p>
      )}
      <div className="row justify-between gap-3 border-t border-line pt-4">
        <p className="min-w-0 flex-[1_1_200px]">{page.stopped ? t.stopped.replace("{business}", () => page.business) : t.stopTitle}</p>
        <button type="button" className="btn btn-white" aria-disabled={pending} onClick={answer(page.stopped ? "ALLOW" : "STOP")}>
          {page.stopped ? t.allow : t.stop}
        </button>
      </div>
    </>
  );
}
