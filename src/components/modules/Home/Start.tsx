import Image from "next/image";
import Link from "next/link";
import { homeCopy } from "@/copy/home";
import { getCopy } from "@/lib/copy";
import { localHref } from "@/lib/i18n";

export async function Start() {
  const { lang, t: copy } = await getCopy(homeCopy);
  const t = copy.start;
  return (
    <section className="pb-24">
      <div className="wrap">
        <div className="ink on-dark row items-stretch overflow-hidden rounded-panel">
          <div className="stack flex-[7_1_420px] justify-center gap-6 px-[clamp(24px,5vw,72px)] py-[clamp(32px,6vw,84px)]">
            <h2 className="d1">
              {t.title} <span className="hand text-on-ink">{t.titleHand}</span> {t.titleEnd}
            </h2>
            <p className="text-[19px] text-on-ink-2">{t.text}</p>
            <div className="row gap-3">
              <Link className="btn btn-big btn-white" href={localHref(lang, "/signup")}>
                {t.signup}
              </Link>
              <Link className="btn btn-big btn-line" href={localHref(lang, "/login")}>
                {t.login}
              </Link>
            </div>
          </div>
          <div className="relative min-h-[420px] flex-[5_1_320px]">
            <Image className="photo" src="/images/box.webp" fill sizes="(max-width: 860px) 100vw, 520px" alt={t.photoAlt} />
          </div>
        </div>
      </div>
    </section>
  );
}
