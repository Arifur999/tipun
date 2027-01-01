import Link from "next/link";
import { LogoMark } from "@/components/shared/Logo";
import { siteCopy } from "@/copy/site";
import { COMPANY } from "@/data/company";
import { getCopy } from "@/lib/copy";
import { localHref } from "@/lib/i18n";

export async function SiteFooter() {
  const { lang, t } = await getCopy(siteCopy);
  const company = COMPANY[lang];
  const groups = [
    {
      title: t.website,
      links: [
        { href: "/pricing", label: t.pricing },
        { href: "/docs", label: t.docs },
      ],
    },
    {
      title: t.account,
      links: [
        { href: "/login", label: t.login },
        { href: "/signup", label: t.signup },
      ],
    },
    {
      title: t.policies,
      links: [
        { href: "/terms", label: t.terms },
        { href: "/privacy", label: t.privacy },
        { href: "/refund", label: t.refund },
      ],
    },
  ];

  return (
    <footer className="overflow-hidden border-t border-line pt-14">
      <div className="wrap row items-start gap-x-12 gap-y-8">
        <div className="stack flex-[3_1_300px] gap-2.5">
          <span className="wordmark">
            <LogoMark /> Tipun
          </span>
          <p className="max-w-[32ch] text-muted">{t.tagline}</p>
          <p className="text-muted">
            {company.nameAndAddress}
            <br />
            {t.partner}: {company.licensedPartner}
          </p>
        </div>
        {groups.map((group) => (
          <div key={group.title} className="stack flex-[1_1_130px]">
            <strong className="font-semibold">{group.title}</strong>
            {group.links.map((link) => (
              <Link key={link.href} href={localHref(lang, link.href)} className="flex min-h-11 items-center py-2 text-muted hover:underline">
                {link.label}
              </Link>
            ))}
          </div>
        ))}
        <div className="stack flex-[1_1_190px] gap-2">
          <strong className="font-semibold">{t.help}</strong>
          <span className="text-muted">
            {t.phone}: {company.phone}
          </span>
          <span className="text-muted">
            {t.email}: {company.email}
          </span>
        </div>
      </div>
      <svg viewBox="0 0 1440 250" aria-hidden="true" className="mt-10 block w-full">
        <text x="720" y="290" textAnchor="middle" className="fill-[#e7e7e7] font-head text-[430px] font-bold tracking-[-8px]">
          Tipun
        </text>
      </svg>
    </footer>
  );
}
