import Link from "next/link";
import { Facts } from "@/components/shared/Facts";
import { homeCopy } from "@/copy/home";
import { getCopy } from "@/lib/copy";
import { localHref } from "@/lib/i18n";

/** For people without numbers: name the area, and see the price before anything is paid. */
export async function Area() {
  const { lang, t: copy } = await getCopy(homeCopy);
  const t = copy.area;
  return (
    <section className="section-end">
      <div className="wrap row items-center gap-x-[72px] gap-y-10">
        <div className="stack min-w-0 flex-[6_1_400px] gap-[22px]">
          <h2 className="d2">
            {t.title} <span className="hand">{t.titleHand}</span>
          </h2>
          <p className="text-[19px]">{t.text}</p>
          <p className="text-muted">{t.honest}</p>
          <Link className="btn btn-big btn-black self-start" href={localHref(lang, "/signup")}>
            {t.button}
          </Link>
        </div>
        <figure className="card min-w-0 flex-[5_1_340px] bg-mist md:p-9">
          <figcaption className="t2 mb-3">{t.sample.title}</figcaption>
          <Facts rows={t.sample.rows} />
          <p className="mt-2 rounded-well bg-paper p-4">{t.sample.message}</p>
        </figure>
      </div>
    </section>
  );
}
