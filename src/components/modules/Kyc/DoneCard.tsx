import type { KycCopy } from "@/copy/kyc";
import type { Kyc } from "@/types/kyc.types";

/** What we know about a customer after every step */
export function DoneCard({ t, kyc, senderName }: { t: KycCopy; kyc: Kyc; senderName: string | null }) {
  const [person, business] = [kyc.IDENTITY.details, kyc.PAPERS.details];
  const asked = business?.senderName;
  const rows = [
    { name: t.done.owner, value: person?.ownerName },
    { name: t.done.nid, value: person && `•••• ${person.nidEnding}` },
    { name: t.done.business, value: business?.businessName },
    { name: t.done.sender, value: senderName ? t.done.senderOn.replace("{name}", senderName) : asked && t.done.senderOff.replace("{name}", asked) },
  ].filter((row) => row.value);
  return (
    <section className="card md:p-7">
      <h2 className="t2">{t.done.title}</h2>
      <p className="text-muted">{t.done.text}</p>
      <dl className="mt-3">
        {rows.map((row) => (
          <div key={row.name} className="row justify-between gap-x-6 border-t border-line py-3">
            <dt className="text-muted">{row.name}</dt>
            <dd className="min-w-0 font-medium break-words">{row.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
