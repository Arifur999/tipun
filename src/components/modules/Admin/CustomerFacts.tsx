import { Facts } from "@/components/shared/Facts";
import { adminCopy } from "@/copy/admin";
import { getCopy } from "@/lib/copy";
import { formatDateTime, formatMoney, formatNumber } from "@/lib/format";
import type { CustomerDetail } from "@/types/admin.types";

export async function CustomerFacts({ customer }: { customer: CustomerDetail }) {
  const { lang, t: copy } = await getCopy(adminCopy);
  const t = copy.customers;
  const { owner, team, monthFee, stoppedAt, heldAt, sender } = customer;
  return (
    <section className="card min-w-0 flex-[5_1_340px] md:p-7">
      <h2 className="t2 mb-3">{t.details}</h2>
      <Facts
        rows={[
          { name: t.balance, value: <strong className="num text-xl">{formatMoney(lang, customer.balance)}</strong> },
          { name: t.refundable, value: formatMoney(lang, customer.refundable) },
          { name: t.month, value: formatMoney(lang, customer.spentThisMonth) },
          ...customer.prices.map(({ service, usual, own }) => ({
            name: copy.prices.services[service],
            value: own ? t.ownPrice.replace("{price}", formatMoney(lang, own)) : formatMoney(lang, usual),
          })),
          ...(monthFee ? [{ name: copy.ownPrice.monthFee, value: formatMoney(lang, monthFee) }] : []),
          ...(sender.on ? [{ name: copy.sender.title, value: sender.on }] : []),
          { name: t.level, value: t.levels[customer.level] },
          { name: t.liveKeys, value: formatNumber(lang, customer.liveKeys) },
          ...(stoppedAt ? [{ name: t.stoppedOwn, value: t.stoppedSince.replace("{date}", formatDateTime(lang, stoppedAt)) }] : []),
          ...(heldAt ? [{ name: t.heldByUs, value: t.stoppedSince.replace("{date}", formatDateTime(lang, heldAt)) }] : []),
          { name: t.owner, value: owner.name },
          { name: t.phone, value: owner.phone },
          { name: t.email, value: owner.emailVerified ? owner.email : [owner.email, t.notConfirmed].filter(Boolean).join(", ") },
          { name: t.login, value: owner.appOn ? t.withApp : t.withSms },
          ...team.map(({ name, phone, maySend }) => ({ name: t.teamMember, value: [name, phone, maySend && t.maySend].filter(Boolean).join(", ") })),
        ]}
      />
    </section>
  );
}
