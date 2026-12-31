"use client";

import { approveVoiceAction, refuseVoiceAction } from "@/app/[lang]/admin/voices/_action";
import { ListenButton } from "@/components/modules/Voice/ListenButton";
import { Facts } from "@/components/shared/Facts";
import { formatDate, formatDateTime, formatNumber } from "@/lib/format";
import { localHref } from "@/lib/i18n";
import type { VoiceToHear } from "@/types/voice.types";
import type { AdminWords } from "./adminWords";
import { CustomerLink } from "./CustomerLink";
import { YesOrReason } from "./YesOrReason";

interface VoiceCardProps extends AdminWords {
  voice: VoiceToHear;
  isApproved: boolean;
}

/** One recording to listen to, and the decision about it. An approved one can be taken back. */
export function VoiceCard({ voice, isApproved, ...words }: VoiceCardProps) {
  const { lang, t } = words;
  const { id, name, seconds, createdAt, business } = voice;
  return (
    <section className="card stack gap-4 md:p-7" aria-label={`${business.name}, ${name}`}>
      <h2 className="text-xl">
        <CustomerLink lang={lang} customer={business} />
      </h2>
      <Facts
        rows={[
          { name: t.voices.name, value: name },
          { name: t.voices.length, value: t.voices.seconds.replace("{count}", formatNumber(lang, seconds)) },
          { name: t.voices.since, value: formatDateTime(lang, createdAt) },
          { name: t.voices.opened, value: formatDate(lang, business.createdAt) },
        ]}
      />
      <div className="row gap-2.5">
        <ListenButton src={localHref(lang, `/admin/voices/${id}/sound`)} label={t.voices.play} about={name} failedText={t.voices.playFailed} />
      </div>
      <YesOrReason
        {...words}
        about={name}
        words={isApproved ? t.voices.takeBack : t.voices.answer}
        yes={isApproved ? undefined : { label: t.voices.answer.yes, sure: t.voices.answer.yesSure, action: approveVoiceAction.bind(null, { id }) }}
        onNo={(reason, harmful) => refuseVoiceAction({ id, reason, harmful })}
      />
    </section>
  );
}
