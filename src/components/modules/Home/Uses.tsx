import Image from "next/image";
import { homeCopy } from "@/copy/home";
import { getCopy } from "@/lib/copy";

export async function Uses() {
  const { t: copy } = await getCopy(homeCopy);
  const t = copy.uses;
  const items = [
    { ...t.shop, src: "/images/shop.webp", box: "flex-[7_1_460px]", sizes: "(max-width: 860px) 100vw, 740px", photo: "" },
    { ...t.courier, src: "/images/rick.webp", box: "flex-[5_1_320px]", sizes: "(max-width: 860px) 100vw, 520px", photo: "" },
    { ...t.area, src: "/images/street.webp", box: "flex-[1_1_100%] min-h-[360px]", sizes: "(max-width: 1280px) 100vw, 1232px", photo: "object-[50%_70%]" },
  ];
  return (
    <section className="section-end">
      <div className="wrap">
        <h2 className="d2 mb-9">{t.title}</h2>
        <div className="row items-stretch gap-5">
          {items.map((item) => (
            <figure key={item.src} className={`use ${item.box}`}>
              <Image className={`photo ${item.photo}`} src={item.src} fill sizes={item.sizes} alt={item.photoAlt} />
              <figcaption>
                <strong className="font-semibold">{item.who}</strong>
                <br />
                {item.message}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
