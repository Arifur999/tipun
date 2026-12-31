import Image from "next/image";
import Link from "next/link";
import { homeCopy } from "@/copy/home";
import { getCopy } from "@/lib/copy";
import { formatNumber } from "@/lib/format";
import { localHref } from "@/lib/i18n";

/** The old way: a notebook page of phone calls that never ends. */
export async function Notebook() {
  const { lang, t: copy } = await getCopy(homeCopy);
  const t = copy.notebook;
  return (
    <section className="section on-dark relative overflow-hidden bg-ink text-paper">
      <Image className="photo" src="/images/goods.webp" fill sizes="100vw" alt="" />
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,rgb(0_0_0/0.05),rgb(0_0_0/0.9)_62%)]" />
      <div className="wrap row relative gap-x-[72px] gap-y-14">
        <div className="min-w-0 flex-[6_1_440px]">
          <div className="notebook">
            <p className="font-semibold text-[#5c5c5c]">{t.heading}</p>
            <ol>
              {t.lines.map((line, i) => (
                <li key={line.name} className="notebook-line">
                  <span className="notebook-number">{formatNumber(lang, i + 1)}</span>
                  <span>{line.name}</span>
                  <span className={line.good ? "text-text" : "text-right text-[#5c5c5c]"}>{line.result}</span>
                </li>
              ))}
            </ol>
            <p className="notebook-line font-semibold">
              <span>{t.left}</span>
              <span className="text-right text-[#5c5c5c]">{t.leftCount}</span>
            </p>
          </div>
        </div>
        <div className="stack flex-[5_1_360px] gap-[22px]">
          <h2 className="d2">{t.title}</h2>
          <p className="text-[19px] text-on-ink-2">{t.text}</p>
          <Link className="btn btn-big btn-white self-start" href={localHref(lang, "/signup")}>
            {t.button}
          </Link>
        </div>
      </div>
    </section>
  );
}
