import { adminCopy } from "@/copy/admin";
import { getCopy } from "@/lib/copy";
import type { CheckDetail } from "@/types/admin.types";
import { CustomerLink } from "./CustomerLink";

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
            <CustomerLink lang={lang} customer={{ id, name }} />
            {suspendedAt && <span className="chip chip-ink">{t.kyc.suspended}</span>}
          </li>
        ))}
      </ul>
    </section>
  );
}
