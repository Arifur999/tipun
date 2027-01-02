import type { Metadata } from "next";
import Link from "next/link";
import { Facts } from "@/components/shared/Facts";
import { helpCopy } from "@/copy/help";
import { COMPANY, WHATSAPP_NUMBER } from "@/data/company";
import { getCopy } from "@/lib/copy";
import { localHref } from "@/lib/i18n";
import { requireMe } from "@/lib/session";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(helpCopy);
  return { title: t.title };
}

/** How to reach us, and the pages that answer most questions. */
export default async function HelpPage() {
  await requireMe();
  const { lang, t } = await getCopy(helpCopy);
  const { phone, email } = COMPANY[lang];
  const topics = [
    { ...t.topics.safety, href: "/dashboard/security" },
    { ...t.topics.recharge, href: "/dashboard/recharge" },
    { ...t.topics.unsent, href: "/dashboard/messages" },
    { ...t.topics.software, href: "/dashboard/docs" },
    { ...t.topics.refund, href: "/refund" },
  ];
  return (
    <div className="stack gap-5">
      <div>
        <h1 className="t1">{t.title}</h1>
        <p className="text-muted">{t.text}</p>
      </div>
      <div className="row items-start gap-5">
        <section className="card min-w-0 flex-[7_1_400px] md:p-7">
          <h2 className="t2 mb-3">{t.first}</h2>
          <ul>
            {topics.map(({ title, text, go, href }) => (
              <li key={href} className="row justify-between gap-x-6 gap-y-3 border-t border-line py-4 last:pb-0">
                <div className="min-w-0 flex-[1_1_220px]">
                  <h3 className="font-semibold">{title}</h3>
                  <p className="text-muted">{text}</p>
                </div>
                <Link href={localHref(lang, href)} className="btn btn-white" aria-label={`${go}: ${title}`} prefetch={false}>
                  {go}
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section className="card min-w-0 flex-[4_1_300px] md:p-7">
          <h2 className="t2 mb-3">{t.contact}</h2>
          <Facts
            rows={[
              { name: t.phone, value: phone },
              ...(WHATSAPP_NUMBER ? [{ name: "WhatsApp", value: `+${WHATSAPP_NUMBER}` }] : []),
              { name: t.email, value: email },
            ]}
          />
          <p className="mt-3 text-muted">{t.from}</p>
        </section>
      </div>
    </div>
  );
}
