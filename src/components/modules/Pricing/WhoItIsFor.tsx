import type { PricingCopy } from "@/copy/pricing";

export function WhoItIsFor({ self, company }: Pick<PricingCopy, "self" | "company">) {
  return (
    <section className="row items-stretch gap-6">
      {[self, company].map((group) => (
        <div key={group.title} className={`card stack flex-[1_1_380px] gap-4 md:p-10 ${group === company ? "bg-ink text-paper" : ""}`}>
          <h2 className="t2 text-2xl">{group.title}</h2>
          <ul className="stack list-disc gap-2 pl-[22px]">
            {group.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
