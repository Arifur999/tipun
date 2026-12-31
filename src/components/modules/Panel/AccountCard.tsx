import { Facts } from "@/components/shared/Facts";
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
    <section className="card min-w-0 flex-[7_1_380px] md:p-7">
      <h2 className="t2">{t.account}</h2>
      <div className="mt-3">
        <Facts rows={rows} />
      </div>
    </section>
  );
}
