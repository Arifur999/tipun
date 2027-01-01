import Link from "next/link";
import { adminCopy } from "@/copy/admin";
import { getCopy } from "@/lib/copy";
import { formatDateTime, formatNumber } from "@/lib/format";
import { localHref } from "@/lib/i18n";
import type { Today } from "@/types/admin.types";

/** What waits for a decision, with the way to it. */
export async function LookNow({ waiting, signupsFull }: Pick<Today, "waiting" | "signupsFull">) {
  const { lang, t } = await getCopy(adminCopy);
  const oldest = waiting.oldestKyc && t.today.kycText.replace("{date}", formatDateTime(lang, waiting.oldestKyc));
  const rows = [
    { count: waiting.watched, title: t.today.watched, text: t.today.watchedText, href: "/admin/watch" },
    { count: waiting.kyc, title: t.today.kyc, text: oldest, href: "/admin/kyc" },
    { count: waiting.campaigns, title: t.today.campaigns, text: t.today.campaignsText, href: "/admin/campaigns" },
    { count: waiting.voices, title: t.today.voices, text: t.today.voicesText, href: "/admin/voices" },
    { count: waiting.areas, title: t.today.areas, text: t.today.areasText, href: "/admin/areas" },
    { count: waiting.recharges, title: t.today.recharges, text: t.today.rechargesText, href: "/admin/recharges" },
    { count: waiting.payouts, title: t.today.payouts, text: t.today.payoutsText, href: "/admin/payouts" },
    { count: waiting.owed, title: t.today.owed, text: t.today.owedText, href: "/admin/customers?tab=owed" },
  ].filter(({ count }) => count > 0);
  return (
    <section className="card min-w-0 flex-[7_1_380px] md:p-7">
      <h2 className="t2 mb-3">{t.today.look}</h2>
      {signupsFull && (
        <div className="well mb-4">
          <h3 className="font-semibold">{t.today.signupsFull}</h3>
          <p>{t.today.signupsFullText}</p>
        </div>
      )}
      {rows.length === 0 && !signupsFull && <p className="text-muted">{t.today.nothing}</p>}
      <ul>
        {rows.map((row) => {
          const title = row.title.replace("{count}", formatNumber(lang, row.count));
          return (
            <li key={row.href} className="row justify-between gap-x-6 gap-y-3 border-t border-line py-4 last:pb-0">
              <div className="min-w-0 flex-[1_1_220px]">
                <h3 className="font-semibold">{title}</h3>
                <p className="text-muted">{row.text}</p>
              </div>
              <Link href={localHref(lang, row.href)} className="btn btn-black" aria-label={`${t.see}: ${title}`}>
                {t.see}
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
