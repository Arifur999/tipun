import Image from "next/image";
import { TickList } from "@/components/shared/TickList";
import { homeCopy } from "@/copy/home";
import { getCopy } from "@/lib/copy";

export async function Safety() {
  const { lang, t: copy } = await getCopy(homeCopy);
  const t = copy.safety;
  return (
    <section className="section overflow-hidden">
      <div className="wrap row gap-x-16 gap-y-12">
        <div className="stack flex-[4_1_340px] gap-[22px]">
          <h2 className="d2">{t.title}</h2>
          <TickList items={t.points} />
        </div>
        <div className="bleed safety-screen min-w-0 flex-[8_1_540px]">
          <Image
            className="product-screen"
            src={`/images/product/security-${lang}.webp`}
            width={2160}
            height={1500}
            sizes="(max-width: 560px) 860px, (max-width: 980px) 100vw, 1000px"
            alt={t.screenAlt}
          />
        </div>
      </div>
    </section>
  );
}
