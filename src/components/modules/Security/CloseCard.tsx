"use client";

import { useEffect, useRef, useState } from "react";
import { closeAccountAction } from "@/app/[lang]/dashboard/security/_action";
import { PasswordForm } from "@/components/shared/PasswordForm";
import { TickList } from "@/components/shared/TickList";
import { POLICY } from "@/data/policy";
import { useUntilLeave } from "@/hooks/useUntilLeave";
import { formatNumber } from "@/lib/format";
import { localHref } from "@/lib/i18n";
import type { SecurityWords } from "./securityWords";

/** The owner leaves. The login is gone with it, so what happened is said right here. */
export function CloseCard(words: SecurityWords) {
  const { lang, t } = words;
  const [open, setOpen] = useUntilLeave(false);
  const [isClosed, setClosed] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const inDays = (text: string) => text.replace("{days}", formatNumber(lang, POLICY.reopenDays));

  useEffect(() => {
    if (isClosed) title.current?.focus();
  }, [isClosed]);

  return (
    <section className={`card stack min-w-0 gap-4 md:p-7 ${isClosed ? "border-2 border-ink" : ""}`}>
      <h2 ref={title} className="t2" tabIndex={-1}>
        {isClosed ? t.closing.done : t.closing.title}
      </h2>
      <p className="text-muted">{isClosed ? inDays(t.closing.doneText) : t.closing.text}</p>
      {isClosed && (
        // Plain, so nothing of the panel stays in memory
        <a href={localHref(lang, "/")} className="btn btn-black self-start">
          {t.closing.leave}
        </a>
      )}
      {!isClosed && (
        <button type="button" className="btn btn-white self-start" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? t.close : t.closing.open}
        </button>
      )}
      {open && !isClosed && (
        <div className="well stack gap-5 md:p-5">
          <TickList items={t.closing.points.map(inDays)} />
          <PasswordForm
            {...words}
            submitLabel={t.closing.submit}
            action={(read) => closeAccountAction({ password: read("password") })}
            onDone={() => setClosed(true)}
          />
        </div>
      )}
    </section>
  );
}
