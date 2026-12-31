import { useId } from "react";
import { voicesCopy } from "@/copy/voices";
import { formatNumber } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import type { Voice } from "@/types/voice.types";

interface VoicePicksProps {
  lang: Lang;
  label: string;
  /** The recordings we have approved */
  voices: Voice[];
  picked: string | null;
  onPick: (voiceId: string) => void;
  problem?: string | false;
}

/** One recording out of the approved ones. */
export function VoicePicks({ lang, label, voices, picked, onPick, problem }: VoicePicksProps) {
  const id = useId();
  return (
    <>
      <h3 className="font-semibold" id={id}>
        {label}
      </h3>
      <div role="group" aria-labelledby={id} className="grid grid-cols-[repeat(auto-fill,minmax(min(180px,100%),1fr))] gap-3">
        {voices.map((voice) => (
          <button key={voice.id} type="button" className="pick min-w-0" aria-pressed={voice.id === picked} onClick={() => onPick(voice.id)}>
            <strong className="max-w-full break-words">{voice.name}</strong>
            <span className="text-muted">{voicesCopy[lang].seconds.replace("{count}", formatNumber(lang, voice.seconds))}</span>
          </button>
        ))}
      </div>
      {problem && (
        <p role="alert" className="font-semibold">
          {problem}
        </p>
      )}
    </>
  );
}
