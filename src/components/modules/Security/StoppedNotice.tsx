import Link from "next/link";
import { securityCopy } from "@/copy/security";
import { getCopy } from "@/lib/copy";
import { localHref } from "@/lib/i18n";
import type { Me } from "@/types/auth.types";
import { safetyService } from "@/services/safety.services";

/** Reminds a customer who stopped all sending, on every page where they would wonder why nothing goes out. */
export async function StoppedNotice({ me }: { me: Me }) {
  if (!me.business) return null;
  const { stoppedAt } = await safetyService.mine();
  if (!stoppedAt) return null;
  const { lang, t } = await getCopy(securityCopy);
  return (
    <section className="card row justify-between gap-x-6 gap-y-3 border-2 border-ink">
      <h2 className="font-semibold">{t.sending.title}</h2>
      <Link href={localHref(lang, "/dashboard/security")} className="btn btn-black">
        {t.sending.go}
      </Link>
    </section>
  );
}
