import { securityCopy } from "@/copy/security";
import { getCopy } from "@/lib/copy";
import { formatDateTime } from "@/lib/format";
import { safetyService } from "@/services/safety.services";
import type { Me } from "@/types/auth.types";

/** Tells a customer that they tried to send something that is not allowed, and what happens if they go on. Never that we look at the account. */
export async function WarningNotice({ me }: { me: Me }) {
  if (!me.business) return null;
  const { held, warning } = await safetyService.warning();
  if (!held && !warning) return null;
  const { lang, t } = await getCopy(securityCopy);
  const words = held ? t.warning.held : t.warning.first;
  return (
    <section className="card ink on-dark stack gap-3 md:p-7">
      <h2 className="t2">{words.title}</h2>
      {warning && (
        <div className="stack gap-1">
          <p className="text-on-ink">{t.warning.tried[warning.kind].replace("{date}", formatDateTime(lang, warning.at))}</p>
          <blockquote className="border-l-2 border-paper pl-4 break-words whitespace-pre-wrap">{warning.text}</blockquote>
        </div>
      )}
      {warning?.reason && <p className="break-words">{warning.reason}</p>}
      <p className="font-semibold">{words.text}</p>
    </section>
  );
}
