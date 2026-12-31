import Image from "next/image";
import { homeCopy } from "@/copy/home";
import { getCopy } from "@/lib/copy";

/** One sample campaign from morning to evening. */
export async function FollowUp() {
  const { t: copy } = await getCopy(homeCopy);
  const t = copy.followUp;
  return (
    <section className="section">
      <div className="wrap row items-stretch gap-x-[72px] gap-y-12">
        <div className="relative min-h-[420px] flex-[5_1_340px] overflow-hidden rounded-[28px]">
          <Image className="photo" src="/images/phone.webp" fill sizes="(max-width: 860px) 100vw, 520px" alt={t.photoAlt} />
        </div>
        <div className="stack min-w-0 flex-[7_1_420px] justify-center gap-[26px]">
          <h2 className="d2">
            {t.title} <span className="hand">{t.titleHand}</span>
          </h2>
          <p className="text-muted">{t.text}</p>
          <ol>
            {t.steps.map((step) => (
              <li key={step.when} className="step">
                <span className="step-when">{step.when}</span>
                <div>
                  <strong className="step-title">{step.title}</strong>
                  <span className="text-muted">{step.note}</span>
                  <span className="step-amount" aria-hidden="true">
                    <i style={{ width: `${step.percent}%` }} />
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
