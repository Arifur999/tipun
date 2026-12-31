import type { Metadata } from "next";
import { Calculator } from "@/components/modules/Pricing/Calculator";
import { RateTable } from "@/components/modules/Pricing/RateTable";
import { WhoItIsFor } from "@/components/modules/Pricing/WhoItIsFor";
import { pricingCopy } from "@/copy/pricing";
import { getCopy } from "@/lib/copy";
import { pageAddresses } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getCopy(pricingCopy);
  return { title: t.pageTitle, description: t.text, alternates: pageAddresses(lang, "/pricing") };
}

export default async function PricingPage() {
  const { lang, t } = await getCopy(pricingCopy);
  return (
    <div className="wrap stack gap-6 pb-24 text-lg">
      <section className="row items-end gap-x-12 gap-y-5 py-8 md:px-12 md:pt-10 md:pb-6">
        <h1 className="d1 flex-[6_1_300px]">{t.title}</h1>
        <p className="flex-[5_1_300px] text-muted">{t.text}</p>
      </section>
      <Calculator lang={lang} t={t.calculator} />
      <RateTable lang={lang} t={t.table} />
      <WhoItIsFor self={t.self} company={t.company} />
    </div>
  );
}
