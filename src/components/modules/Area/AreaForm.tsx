"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { askAreaAction } from "@/app/[lang]/dashboard/areas/_action";
import { Field } from "@/components/shared/Field";
import { SelectField } from "@/components/shared/SelectField";
import type { AreasCopy } from "@/copy/areas";
import type { ErrorsCopy } from "@/copy/errors";
import { useFocusProblem } from "@/hooks/useFocusProblem";
import { useSubmit } from "@/hooks/useSubmit";
import type { StartTimes } from "@/lib/dhakaTime";
import { failureText } from "@/lib/failureText";
import type { Lang } from "@/lib/i18n";
import { DISTRICTS, type AreaChannel, type District } from "@/types/area.types";
import type { Voice } from "@/types/voice.types";
import { MAX_NOTE, MAX_PLACES } from "@/zod/area.validation";
import { AreaMessage } from "./AreaMessage";

interface AreaFormProps {
  lang: Lang;
  t: AreasCopy["form"];
  errors: ErrorsCopy;
  districts: Record<District, string>;
  /** The recordings we have approved. Null while calls are not possible at all. */
  voices: Voice[] | null;
  times: StartTimes;
}

/** Asks for the price of an SMS or a call to an area. Nothing is charged here. */
export function AreaForm({ lang, t, errors, districts, voices, times }: AreaFormProps) {
  const router = useRouter();
  const [channel, setChannel] = useState<AreaChannel>("SMS");
  const [text, setText] = useState("");
  const [voiceId, setVoiceId] = useState("");
  const [isSent, setIsSent] = useState(false);
  const { pending, failure, submit, isWrong } = useSubmit();
  const form = useFocusProblem(failure);
  const options = DISTRICTS.map((district) => ({ value: district, label: districts[district] })).sort((a, b) => a.label.localeCompare(b.label, lang));

  const ask = (filled: FormData) => {
    const read = (field: string) => String(filled.get(field) ?? "");
    const about = { district: read("district") as District, places: read("places"), people: read("people"), startAt: read("startAt"), note: read("note") };
    return askAreaAction(channel === "SMS" ? { channel, text, ...about } : { channel, voiceId, ...about });
  };
  const start = () => {
    form.current?.reset();
    setText("");
    setVoiceId("");
    setIsSent(true);
    router.refresh();
  };

  return (
    <form
      ref={form}
      method="post"
      noValidate
      className="stack min-w-0 flex-[7_1_420px] gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        if (pending) return;
        const filled = new FormData(event.currentTarget);
        setIsSent(false);
        submit(() => ask(filled), start);
      }}
    >
      <section className="card stack gap-4 md:p-7">
        <h2 className="t2">{t.where}</h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-4">
          <SelectField label={t.district} name="district" empty={t.pick} options={options} problem={isWrong("district") && t.districtProblem} />
          <Field label={t.places} name="places" autoComplete="off" maxLength={MAX_PLACES} hint={t.placesHint} problem={isWrong("places") && t.placesProblem} />
          <Field
            label={t.people}
            name="people"
            inputMode="numeric"
            autoComplete="off"
            maxLength={12}
            hint={t.peopleHint}
            problem={isWrong("people") && t.peopleProblem}
          />
          <Field
            label={t.startAt}
            name="startAt"
            type="datetime-local"
            min={times.from}
            max={times.to}
            hint={t.startAtHint}
            problem={isWrong("startAt") && t.startAtProblem}
          />
        </div>
        <Field label={t.note} name="note" autoComplete="off" maxLength={MAX_NOTE} hint={t.noteHint} problem={isWrong("note") && t.noteProblem} />
      </section>
      <AreaMessage
        lang={lang}
        t={t}
        voices={voices}
        channel={channel}
        onChannel={setChannel}
        text={text}
        onText={setText}
        voiceId={voiceId}
        onVoice={setVoiceId}
        problem={(isWrong("text") && t.textProblem) || (isWrong("voiceId") && t.voiceProblem)}
      />
      {failure && !failure.fields?.length && (
        <p role="alert" className="font-medium">
          {failureText(lang, errors, failure)}
        </p>
      )}
      <div className="row gap-3">
        <button type="submit" className="btn btn-big btn-black" aria-disabled={pending}>
          {t.submit}
        </button>
        <p role="status" className="font-medium">
          {isSent && t.sent}
        </p>
      </div>
    </form>
  );
}
