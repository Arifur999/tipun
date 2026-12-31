import Link from "next/link";
import { adminCopy } from "@/copy/admin";
import { panelCopy } from "@/copy/panel";
import { getCopy } from "@/lib/copy";
import { formatMoney } from "@/lib/format";
import { localHref } from "@/lib/i18n";
import type { Today } from "@/types/admin.types";

export async function TopSenders({ top }: { top: Today["top"] }) {
  const { lang, t } = await getCopy(adminCopy);
  const { kinds } = panelCopy[lang];
  return (
    <section className="card stack min-w-0 flex-[5_1_300px] gap-3 md:p-7">
      <h2 className="t2">{t.today.top}</h2>
      {top.length === 0 && <p className="text-muted">{t.today.topNone}</p>}
      <ul>
        {top.map(({ id, name, kind, spent }) => (
          <li key={id} className="row justify-between gap-x-6 gap-y-1 border-t border-line py-3 first:border-0">
            <div className="min-w-0 flex-[1_1_160px]">
              <Link href={localHref(lang, `/admin/customers/${id}`)} className="font-semibold break-words underline underline-offset-4" prefetch={false}>
                {name}
              </Link>
              <p className="text-muted">{kinds[kind]}</p>
            </div>
            <strong className="num text-lg">{formatMoney(lang, spent)}</strong>
          </li>
        ))}
      </ul>
      <Link href={localHref(lang, "/admin/customers")} className="btn btn-white mt-auto self-start">
        {t.today.allCustomers}
      </Link>
    </section>
  );
}
