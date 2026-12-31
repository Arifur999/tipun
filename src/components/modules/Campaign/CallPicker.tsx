import Link from "next/link";
import { VoicePicks } from "@/components/modules/Voice/VoicePicks";
import type { CampaignsCopy } from "@/copy/campaigns";
import { formatNumber } from "@/lib/format";
import { localHref, type Lang } from "@/lib/i18n";
import { CALL_AFTER, type CallAfter } from "@/types/campaign.types";
import type { Voice } from "@/types/voice.types";

interface CallPickerProps {
  lang: Lang;
  t: CampaignsCopy["form"];
  /** The recordings we have approved */
  voices: Voice[];
  /** Null means nobody is called. */
  after: CallAfter | null;
  onAfter: (after: CallAfter | null) => void;
  picked: string | null;
  onPick: (voiceId: string) => void;
  /** Whether people can answer the SMS at all */
  hasLink: boolean;
  problem?: string | false;
  /** The draft, or the campaign it was copied from, called people */
  hadCalls: boolean;
}

/** Whether people who do not answer get a call, after how long, and what they hear. */
export function CallPicker({ lang, t, voices, after, onAfter, picked, onPick, hasLink, problem, hadCalls }: CallPickerProps) {
  const choices = [null, ...CALL_AFTER];
  const toVoices = (
    <Link href={localHref(lang, "/dashboard/voices")} className="btn btn-white self-start">
      {t.toVoices}
    </Link>
  );
  return (
    <section className="card stack gap-3.5">
      <h2 className="t2" id="call-after">
        {t.calls}
      </h2>
      {voices.length === 0 && (
        <>
          {hadCalls && <p className="font-semibold">{t.callsLost}</p>}
          <p>{t.noVoices}</p>
          {toVoices}
        </>
      )}
      {voices.length > 0 && (
        <div className="seg self-start" role="group" aria-labelledby="call-after">
          {choices.map((choice) => (
            <button key={choice} type="button" aria-pressed={choice === after} onClick={() => onAfter(choice)}>
              {choice ? t.afterHours.replace("{hours}", formatNumber(lang, choice)) : t.noCall}
            </button>
          ))}
        </div>
      )}
      {voices.length > 0 && after && (
        <>
          <VoicePicks lang={lang} label={t.voice} voices={voices} picked={picked} onPick={onPick} problem={problem} />
          <p>{t.keys}</p>
          <p className="text-muted">{hasLink ? t.callHours : t.callEveryone}</p>
          {toVoices}
        </>
      )}
    </section>
  );
}
