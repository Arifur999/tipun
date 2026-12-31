import Link from "next/link";
import { CodeTabs } from "@/components/modules/Home/CodeTabs";
import { TickList } from "@/components/shared/TickList";
import { homeCopy } from "@/copy/home";
import { homeSamples } from "@/data/codeSamples";
import { getCopy } from "@/lib/copy";
import { localHref } from "@/lib/i18n";

export async function Developers() {
  const { lang, t: copy } = await getCopy(homeCopy);
  const t = copy.developers;
  const samples = homeSamples(lang);
  return (
    <section className="section bg-mist">
      <div className="wrap row gap-x-[72px] gap-y-12">
        <div className="stack flex-[5_1_340px] gap-[22px]">
          <h2 className="d2">{t.title}</h2>
          <TickList items={t.points} />
          <div className="row gap-3">
            <Link className="btn btn-black" href={localHref(lang, "/docs")}>
              {t.docs}
            </Link>
            <Link className="btn btn-white" href={localHref(lang, "/pricing")}>
              {t.rates}
            </Link>
          </div>
        </div>
        <CodeTabs
          label={t.tabsLabel}
          tabs={[
            { id: "sms", name: t.tabs.sms, ...samples.sms },
            { id: "otp", name: t.tabs.otp, ...samples.otp },
            { id: "call", name: t.tabs.call, ...samples.call },
          ]}
        />
      </div>
    </section>
  );
}
