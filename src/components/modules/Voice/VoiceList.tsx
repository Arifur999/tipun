import { deleteVoiceAction } from "@/app/[lang]/dashboard/voices/_action";
import { ConfirmButton } from "@/components/shared/ConfirmButton";
import { FocusOnChange } from "@/components/shared/FocusOnChange";
import { errorsCopy } from "@/copy/errors";
import { voicesCopy } from "@/copy/voices";
import { getCopy } from "@/lib/copy";
import { formatDate, formatNumber } from "@/lib/format";
import { localHref } from "@/lib/i18n";
import type { Voice, VoiceStatus } from "@/types/voice.types";
import { ListenButton } from "./ListenButton";

const LOOK: Record<VoiceStatus, string> = { WAITING: "", APPROVED: "chip-ink", REFUSED: "chip-line" };

export async function VoiceList({ voices, canDelete }: { voices: Voice[]; canDelete: boolean }) {
  const { lang, t } = await getCopy(voicesCopy);
  return (
    <FocusOnChange value={voices.length} onlyWhenLost>
      <section className="card min-w-0 md:p-7">
        <h2 className="t2 mb-3" data-focus tabIndex={-1}>
          {t.list}
        </h2>
        {voices.length === 0 && <p className="text-muted">{t.none}</p>}
        <ul>
          {voices.map(({ id, name, status, refusedFor, seconds, createdAt }) => (
            <li key={id} className="stack gap-3 border-t border-line py-4 last:pb-0">
              <div className="row justify-between gap-x-6 gap-y-2">
                <div className="min-w-0 flex-[1_1_200px]">
                  <h3 className="font-semibold break-words">{name}</h3>
                  <p className="text-muted">
                    {t.seconds.replace("{count}", formatNumber(lang, seconds))}, {formatDate(lang, createdAt)}
                  </p>
                </div>
                <span className={`chip ${LOOK[status]}`.trim()}>{t.states[status]}</span>
              </div>
              {refusedFor && <p className="break-words">{t.reason.replace("{reason}", () => refusedFor)}</p>}
              <div className="row gap-2.5">
                <ListenButton src={localHref(lang, `/dashboard/voices/${id}/sound`)} label={t.play} about={name} failedText={t.playFailed} />
                {canDelete && (
                  <ConfirmButton
                    lang={lang}
                    errors={errorsCopy[lang]}
                    label={t.remove}
                    sure={t.removeSure}
                    no={t.no}
                    about={name}
                    action={deleteVoiceAction.bind(null, { id })}
                  />
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </FocusOnChange>
  );
}
