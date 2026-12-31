import Link from "next/link";
import { adminCopy } from "@/copy/admin";
import { getCopy } from "@/lib/copy";
import { localHref } from "@/lib/i18n";
import type { CheckDetail } from "@/types/admin.types";

/** A warning, not a verdict: one person may own two shops. */
export async function SameNid({ others }: { others: CheckDetail["sameNid"] }) {
  const { lang, t } = await getCopy(adminCopy);
  return (
    <section className="card stack gap-2 border-2 border-ink md:p-7">
      <h2 className="font-semibold">{t.kyc.sameNid}</h2>
      <p>{t.kyc.sameNidText}</p>
      <ul className="row gap-x-6 gap-y-2">
        {others.map(({ id, name, suspendedAt }) => (
          <li key={id} className="row min-w-0 gap-2">
            <Link href={localHref(lang, `/admin/customers/${id}`)} className="font-semibold break-words underline underline-offset-4" prefetch={false}>
              {name}
            </Link>
            {suspendedAt && <span className="chip chip-ink">{t.kyc.suspended}</span>}
          </li>
        ))}
      </ul>
    </section>
  );
}
