"use client";

import { useState } from "react";
import { WhatsAppIcon } from "@/components/shared/BrandIcons";
import type { Question } from "@/copy/home";
import { WHATSAPP_NUMBER } from "@/data/company";

interface Props {
  title: string;
  whatsapp: string;
  items: (Question & { number: string })[];
}

/** Questions on one side, the answer as a chat on the other. */
export function QuestionChat({ title, whatsapp, items }: Props) {
  const [index, setIndex] = useState(0);
  const current = items[index];
  return (
    <div className="row items-stretch gap-x-14 gap-y-8">
      <div className="stack flex-[6_1_400px] gap-1.5">
        <h2 className="d2 mb-[18px]">{title}</h2>
        {items.map((item, i) => (
          <button key={item.ask} type="button" className="question" aria-pressed={i === index} onClick={() => setIndex(i)}>
            <span className="font-semibold">{item.number}</span>
            {item.ask}
          </button>
        ))}
      </div>
      <div className="card stack min-h-[440px] flex-[5_1_340px] p-0 shadow-[0_24px_50px_rgb(0_0_0/0.1)]">
        <div className="border-b border-line px-6 py-[18px] font-semibold">Tipun</div>
        <div className="stack flex-1 justify-end gap-3.5 p-6" aria-live="polite">
          <p className="max-w-[86%] self-end rounded-[18px_18px_4px_18px] bg-ink px-[18px] py-3 text-paper">{current.ask}</p>
          <p className="max-w-[90%] self-start rounded-[18px_18px_18px_4px] bg-mist px-[18px] py-3.5">{current.answer}</p>
        </div>
        {WHATSAPP_NUMBER && (
          <div className="p-4">
            <a className="btn btn-white w-full border-edge" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              {whatsapp}
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
