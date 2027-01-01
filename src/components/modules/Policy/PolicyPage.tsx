import Link from "next/link";
import { Facts } from "@/components/shared/Facts";
import { policyCopy, type Policy } from "@/copy/policy";
import { COMPANY } from "@/data/company";
import { POLICY_SINCE, type PolicyPath } from "@/data/policy";
import { getCopy } from "@/lib/copy";
import { formatDate, formatNumber } from "@/lib/format";
import { localHref } from "@/lib/i18n";
import { PolicySection } from "./PolicySection";

/**
 * The terms, the privacy and the refund page look the same: the title, a list of the parts, the parts with a number each, and how to reach us.
 * On a wide screen the list stands on the left and stays in sight.
 */
export async function PolicyPage({ path, policy }: { path: PolicyPath; policy: Policy }) {
  const { lang, t } = await getCopy(policyCopy);
  const company = COMPANY[lang];
  const pages: { href: PolicyPath; label: string }[] = [
    { href: "/terms", label: t.tabs.terms },
    { href: "/privacy", label: t.tabs.privacy },
    { href: "/refund", label: t.tabs.refund },
  ];
  const parts = Object.entries(policy.parts);
  const numbered = (index: number, title: string) => `${formatNumber(lang, index + 1)}. ${title}`;

  return (
    <div className="wrap grid gap-5 pb-24 text-[17px] lg:grid-cols-[270px_minmax(0,1fr)] lg:gap-x-6">
      <section className="card stack items-start gap-4 md:p-10 lg:col-start-2">
        <nav aria-label={t.pages} className="seg">
          {pages.map(({ href, label }) => (
            <Link key={href} href={localHref(lang, href)} aria-current={href === path ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
        <h1 className="d2">{policy.pageTitle}</h1>
        <p className="max-w-[60ch] text-muted">{policy.text}</p>
        {POLICY_SINCE ? (
          <p className="text-muted">{t.since.replace("{date}", formatDate(lang, POLICY_SINCE))}</p>
        ) : (
          <p className="well self-stretch text-text-2">
            <strong className="font-semibold">{t.draftTitle}</strong> {t.draft}
          </p>
        )}
      </section>
      <nav aria-label={t.onThisPage} className="card stack gap-0.5 p-4 lg:sticky lg:top-6 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-start">
        {parts.map(([id, { title }], index) => (
          <a key={id} className="nav-item" href={`#${id}`}>
            {numbered(index, title)}
          </a>
        ))}
        <a className="nav-item" href="#contact">
          {numbered(parts.length, t.contact)}
        </a>
      </nav>
      <article className="card stack min-w-0 gap-7 md:p-10 lg:col-start-2">
        {parts.map(([id, { title, ...part }], index) => (
          <PolicySection key={id} id={id} title={numbered(index, title)} part={part} />
        ))}
        <PolicySection id="contact" title={numbered(parts.length, t.contact)} part={{ text: t.contactText }}>
          <Facts
            rows={[
              { name: t.company, value: company.nameAndAddress },
              { name: t.phone, value: company.phone },
              { name: t.email, value: company.email },
            ]}
          />
        </PolicySection>
      </article>
    </div>
  );
}
