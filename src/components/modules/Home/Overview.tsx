import Image from "next/image";
import { TickList } from "@/components/shared/TickList";
import { homeCopy } from "@/copy/home";
import { getCopy } from "@/lib/copy";

export async function Overview() {
  const { lang, t: copy } = await getCopy(homeCopy);
  const t = copy.overview;
  return (
    <section className="section overflow-hidden pt-[72px]">
      <div className="wrap row gap-x-16 gap-y-12">
        <div className="stack flex-[1_1_320px] gap-[22px]">
          <h2 className="d2">{t.title}</h2>
          <p className="text-muted">{t.text}</p>
          <TickList items={t.points} />
        </div>
        <div className="bleed product relative min-w-0 flex-[2.2_1_560px]">
          <Image
            className="product-screen"
            src={`/images/product/furnify-${lang}.webp`}
            width={2160}
            height={1350}
            sizes="(max-width: 980px) 100vw, 1100px"
            alt={t.screenAlt}
          />
          <div className="product-phone">
            <Image src={`/images/product/furnify-phone-${lang}.webp`} width={754} height={1632} sizes="300px" alt={t.phoneAlt} className="block w-full" />
          </div>
          <p className="product-caption">{t.caption}</p>
        </div>
      </div>
    </section>
  );
}
