import type { ChangeEvent, ReactNode } from "react";
import { useEarlyText } from "@/hooks/useEarlyText";
import type { CampaignsCopy } from "@/copy/campaigns";
import { formatNumber } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import type { measureSms } from "@/lib/smsText";
import { MAX_TEXT } from "@/zod/campaign.validation";

interface SmsWriterProps {
  lang: Lang;
  t: CampaignsCopy["form"];
  text: string;
  size: ReturnType<typeof measureSms>;
  onText: (text: string) => void;
  problem?: string | false;
  children?: ReactNode;
}

/** The text of the SMS, with how many it takes and buttons for the places that differ per person. */
export function SmsWriter({ lang, t, text, size, onText, problem, children }: SmsWriterProps) {
  const write = (event: ChangeEvent<HTMLTextAreaElement>) => onText(event.target.value);
  const area = useEarlyText<HTMLTextAreaElement>({ value: text, onChange: write });
  const count = (value: number) => formatNumber(lang, value);

  const insert = (word: string) => {
    const field = area.current;
    if (!field) return;
    const before = text.slice(0, field.selectionStart);
    const start = before + (/\S$/.test(before) ? " " : "") + word;
    const whole = start + text.slice(field.selectionEnd);
    if (whole.length > MAX_TEXT) return;
    onText(whole);
    // React first has to write the new text into the field
    requestAnimationFrame(() => {
      field.focus();
      field.setSelectionRange(start.length, start.length);
    });
  };

  return (
    <section className="card stack gap-3.5">
      <h2 className="t2">{t.sms}</h2>
      <div className="field">
        <label htmlFor="sms-text">{t.smsText}</label>
        <textarea
          ref={area}
          id="sms-text"
          name="smsText"
          className="input resize-y"
          rows={5}
          maxLength={MAX_TEXT}
          placeholder={t.example}
          value={text}
          onChange={write}
          aria-invalid={problem ? true : undefined}
          aria-describedby="sms-size"
        />
        <span id="sms-size" className={problem ? "font-semibold" : "hint"}>
          {problem || `${t.count.replace("{letters}", count(size.size)).replace("{parts}", count(size.parts))} ${size.small ? t.long : t.short}`}
        </span>
      </div>
      <div className="row gap-2.5">
        <button type="button" className="btn btn-white" onClick={() => insert(t.nameWord)}>
          {t.addName}
        </button>
        <button type="button" className="btn btn-white" onClick={() => insert(t.linkWord)}>
          {t.addLink}
        </button>
      </div>
      <p className="text-[15px] text-muted">{t.linkHint}</p>
      <p className="text-[15px] font-medium">{t.rule}</p>
      {children}
    </section>
  );
}
