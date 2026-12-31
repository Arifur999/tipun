import { panelCopy } from "@/copy/panel";
import { getCopy } from "@/lib/copy";
import type { Me } from "@/types/auth.types";

export async function AccountCard({ me }: { me: Me }) {
  const { t } = await getCopy(panelCopy);
  const rows = [
    ...(me.business ? [{ name: t.kind, value: t.kinds[me.business.kind] }] : []),
    { name: t.phone, value: me.phone },
    { name: t.email, value: me.email },
    { name: t.login, value: t.loginValue },
  ];
  return (
    <section className="card ink on-dark min-w-0 flex-[6_1_340px] p-7">
      <h2 className="t2">{t.account}</h2>
      <dl className="mt-3">
        {rows.map((row) => (
          <div key={row.name} className="row justify-between gap-x-6 border-t border-line-ink py-3.5">
            <dt className="text-on-ink">{row.name}</dt>
            <dd className="min-w-0 font-medium break-words">{row.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
