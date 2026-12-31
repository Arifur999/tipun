import { QuestionChat } from "@/components/modules/Home/QuestionChat";
import { homeCopy } from "@/copy/home";
import { getCopy } from "@/lib/copy";
import { formatNumber } from "@/lib/format";

export async function Questions() {
  const { lang, t: copy } = await getCopy(homeCopy);
  const t = copy.questions;
  const items = t.items.map((item, i) => ({ ...item, number: `${formatNumber(lang, 0)}${formatNumber(lang, i + 1)}` }));
  return (
    <section className="section-end">
      <div className="wrap">
        <QuestionChat title={t.title} whatsapp={t.whatsapp} items={items} />
      </div>
    </section>
  );
}
