import Link from "next/link";
import type { ChangeEvent } from "react";
import { VoicePicks } from "@/components/modules/Voice/VoicePicks";
import type { AreasCopy } from "@/copy/areas";
import { useEarlyText } from "@/hooks/useEarlyText";
import { formatNumber } from "@/lib/format";
import { localHref, type Lang } from "@/lib/i18n";
import { measureSms } from "@/lib/smsText";
import type { AreaChannel } from "@/types/area.types";
import type { Voice } from "@/types/voice.types";
import { MAX_TEXT } from "@/zod/campaign.validation";

interface AreaMessageProps {
  lang: Lang;
  t: AreasCopy["form"];
  voices: Voice[] | null;
  channel: AreaChannel;
  onChannel: (channel: AreaChannel) => void;
  text: string;
  onText: (text: string) => void;
  voiceId: string;
  onVoice: (voiceId: string) => void;
  problem?: string | false;
}

/** An SMS to write, or a recording to pick. */
export function AreaMessage({ lang, t, voices, channel, onChannel, text, onText, voiceId, onVoice, problem }: AreaMessageProps) {
  const write = (event: ChangeEvent<HTMLTextAreaElement>) => onText(event.target.value);
  const box = useEarlyText<HTMLTextAreaElement>({ value: text, onChange: write });
  const size = measureSms(text.trim());
  const sizeText = t.size.replace("{letters}", formatNumber(lang, size.size)).replace("{parts}", formatNumber(lang, size.parts));
  return (
    <section className="card stack gap-4 md:p-7">
      <h2 className="t2" id="area-channel">
        {t.what}
      </h2>
      {voices && (
        <div className="seg self-start" role="group" aria-labelledby="area-channel">
          {(["SMS", "CALL"] as const).map((choice) => (
            <button key={choice} type="button" aria-pressed={choice === channel} onClick={() => onChannel(choice)}>
              {t.channels[choice]}
            </button>
          ))}
        </div>
      )}
      {channel === "SMS" ? (
        <div className="field">
          <label htmlFor="area-text">{t.smsText}</label>
          <textarea
            ref={box}
            id="area-text"
            className="input resize-y"
            rows={5}
            maxLength={MAX_TEXT}
            placeholder={t.example}
            value={text}
            onChange={write}
            aria-invalid={problem ? true : undefined}
            aria-describedby="area-size"
          />
          <span id="area-size" className={problem ? "font-semibold" : "hint"}>
            {problem || sizeText}
          </span>
        </div>
      ) : voices?.length ? (
        <VoicePicks lang={lang} label={t.voice} voices={voices} picked={voiceId} onPick={onVoice} problem={problem} />
      ) : (
        <>
          <p>{t.noVoices}</p>
          <Link href={localHref(lang, "/dashboard/voices")} className="btn btn-white self-start">
            {t.toVoices}
          </Link>
        </>
      )}
      <p className="text-[15px] font-medium">{t.rule}</p>
    </section>
  );
}
