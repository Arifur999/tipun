import Image from "next/image";
import Link from "next/link";
import { MessageStory } from "@/components/modules/Home/MessageStory";
import { homeCopy } from "@/copy/home";
import { getCopy } from "@/lib/copy";
import { localHref } from "@/lib/i18n";
import caller from "../../../../public/images/caller.webp";

export async function Hero() {
  const { lang, t: copy } = await getCopy(homeCopy);
  const t = copy.hero;
  return (
    <section className="hero">
      <div className="wrap w-full">
        <div className="hero-in">
          <div className="stack max-w-[590px] gap-6">
            <h1>
              {t.title}
              <span>
                {t.titleRest[0]}
                <br />
                {t.titleRest[1]}
              </span>
            </h1>
            <p className="max-w-[480px] text-xl/[1.6] text-[#444444]">{t.text}</p>
            <div className="row gap-3">
              <Link className="btn btn-big btn-black" href={localHref(lang, "/signup")}>
                {t.signup}
              </Link>
              <Link className="btn btn-big btn-line" href={localHref(lang, "/docs")}>
                {t.api}
              </Link>
            </div>
            <p className="text-[#444444]">{t.note}</p>
          </div>
        </div>
      </div>
      <div className="stage">
        <Image src={caller} alt={t.photoAlt} preload sizes="(max-width: 760px) 125vw, (max-width: 1180px) 680px, 855px" className="stage-photo" />
        <MessageStory t={t} />
      </div>
    </section>
  );
}
