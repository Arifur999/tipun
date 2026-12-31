import { securityCopy } from "@/copy/security";
import { getCopy } from "@/lib/copy";

/** We stopped everyone's sending, for example because a supplier has a problem. Nothing the customer can do about it. */
export async function StoppedByUs() {
  const { t } = await getCopy(securityCopy);
  return (
    <section className="card stack gap-1 border-2 border-ink">
      <h2 className="font-semibold">{t.sending.byUs}</h2>
      <p>{t.sending.byUsText}</p>
    </section>
  );
}
