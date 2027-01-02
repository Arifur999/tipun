import Link from "next/link";
import { securityCopy } from "@/copy/security";
import { teamCopy } from "@/copy/team";
import { getCopy } from "@/lib/copy";
import { localHref } from "@/lib/i18n";
import { isOwner } from "@/lib/session";
import type { Me } from "@/types/auth.types";
import { safetyService } from "@/services/safety.services";
import { StoppedByUs } from "./StoppedByUs";

/** Says that all sending is stopped, on every page where a customer would wonder why nothing goes out. */
export async function StoppedNotice({ me }: { me: Me }) {
  if (!me.business) return null;
  const { stoppedAt, stoppedByUs } = await safetyService.mine();
  if (!stoppedAt) return stoppedByUs ? <StoppedByUs /> : null;
  const { lang, t } = await getCopy(securityCopy);
  return (
    <>
      {stoppedByUs && <StoppedByUs />}
      <section className="card row justify-between gap-x-6 gap-y-3 border-2 border-ink">
        <h2 className="font-semibold outline-none" data-focus tabIndex={-1}>
          {t.sending.title}
        </h2>
        {isOwner(me) ? (
          <Link href={localHref(lang, "/dashboard/security")} className="btn btn-black">
            {t.sending.go}
          </Link>
        ) : (
          <p className="text-muted">{teamCopy[lang].askOwner.stopped}</p>
        )}
      </section>
    </>
  );
}
