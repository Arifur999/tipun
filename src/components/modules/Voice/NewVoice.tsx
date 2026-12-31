"use client";

import { useRouter } from "next/navigation";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { addVoiceAction } from "@/app/[lang]/dashboard/voices/_action";
import { Field } from "@/components/shared/Field";
import type { ErrorsCopy } from "@/copy/errors";
import type { VoicesCopy } from "@/copy/voices";
import { useFocusProblem } from "@/hooks/useFocusProblem";
import { useRecorder } from "@/hooks/useRecorder";
import { useSubmit } from "@/hooks/useSubmit";
import { failureText } from "@/lib/failureText";
import { formatNumber } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import { toPhoneSound, type SoundProblem } from "@/lib/phoneSound";
import { MAX_SECONDS, MAX_VOICE_NAME, MIN_SECONDS } from "@/zod/voice.validation";
import { SoundPlayer } from "./SoundPlayer";

type Problem = SoundProblem | "noMicrophone" | "nothing";

/** Record something or choose a file, hear how it sounds on the phone, then hand it in. Nothing is sent before that. */
export function NewVoice({ lang, t, errors }: { lang: Lang; t: VoicesCopy; errors: ErrorsCopy }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [sound, setSound] = useState<File | null>(null);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [reading, setReading] = useState(false);
  const [said, setSaid] = useState("");
  const { pending, failure, submit, isWrong } = useSubmit();
  const form = useFocusProblem(failure);
  const count = (value: number) => formatNumber(lang, value);
  const withLimits = (text: string) => text.replace("{min}", count(MIN_SECONDS)).replace("{max}", count(MAX_SECONDS));

  const read = async (chosen: Blob) => {
    setReading(true);
    const result = await toPhoneSound(chosen);
    setReading(false);
    if ("file" in result) setSound(result.file);
    else setProblem(result.problem);
  };
  const recorder = useRecorder({ maxSeconds: MAX_SECONDS, onSound: read, onProblem: () => setProblem("noMicrophone") });
  const busy = reading || pending || recorder.asking;

  /** What was there before is gone, and so is what we said about it. */
  const startOver = () => {
    setSound(null);
    setProblem(null);
    setSaid("");
  };
  const record = () => {
    if (recorder.recording) return recorder.stop();
    if (busy) return;
    startOver();
    recorder.start();
  };
  const choose = (event: ChangeEvent<HTMLInputElement>) => {
    const chosen = event.target.files?.[0];
    // Emptied, so the same file can be picked again
    event.target.value = "";
    if (!chosen || busy) return;
    startOver();
    read(chosen);
  };

  const handIn = (event: FormEvent) => {
    event.preventDefault();
    if (busy || recorder.recording) return;
    if (!sound) return setProblem("nothing");
    const filled = new FormData();
    filled.set("name", name);
    filled.set("file", sound);
    submit(
      () => addVoiceAction(filled),
      () => {
        startOver();
        setName("");
        setSaid(t.sent);
        router.refresh();
      },
    );
  };

  return (
    <form ref={form} method="post" onSubmit={handIn} noValidate className="card stack min-w-0 flex-[7_1_400px] gap-4 md:p-7">
      <h2 className="t2">{t.create}</h2>
      <Field
        label={t.name}
        name="voiceName"
        autoComplete="off"
        maxLength={MAX_VOICE_NAME}
        hint={t.nameHint}
        value={name}
        onChange={(event) => setName(event.target.value)}
        problem={isWrong("name") && t.nameProblem}
      />
      <div className="well stack gap-3 md:p-5">
        <div className="row gap-2.5">
          <button type="button" className={`btn ${recorder.recording ? "btn-black" : "btn-white"}`} aria-disabled={busy} onClick={record}>
            {recorder.recording ? t.stop : sound ? t.recordAgain : t.record}
          </button>
          {recorder.recording ? (
            <p className="row gap-2.5 font-medium">
              <span aria-hidden="true" className="size-2.5 rounded-full bg-ink motion-safe:animate-pulse" />
              <span role="status">{t.recording}</span>
              <span className="num">{t.seconds.replace("{count}", count(recorder.seconds))}</span>
            </p>
          ) : (
            <label className="btn btn-white cursor-pointer has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-aria-disabled:cursor-progress has-aria-disabled:opacity-55">
              <input
                type="file"
                accept="audio/*"
                className="sr-only"
                aria-label={t.choose}
                // Really disabled, it would lose the focus, and people without a mouse would start again at the top of the page
                aria-disabled={busy}
                onClick={(event) => busy && event.preventDefault()}
                onChange={choose}
              />
              <span aria-hidden="true">{reading ? t.reading : t.choose}</span>
            </label>
          )}
          <span role="status" className="sr-only">
            {reading && t.reading}
          </span>
        </div>
        {sound && (
          <div className="stack gap-2">
            <h3 className="font-semibold">{t.preview}</h3>
            <SoundPlayer sound={sound} label={t.preview} />
          </div>
        )}
        {problem ? (
          <p role="alert" className="font-semibold">
            {withLimits(t.problems[problem])}
          </p>
        ) : (
          !sound && <p className="text-muted">{withLimits(t.length)}</p>
        )}
      </div>
      {failure && !isWrong("name") && (
        <p role="alert" className="font-medium">
          {failureText(lang, errors, failure)}
        </p>
      )}
      <button type="submit" className="btn btn-black self-start" aria-disabled={busy || recorder.recording}>
        {t.submit}
      </button>
      <p role="status" className="font-medium empty:sr-only">
        {said}
      </p>
    </form>
  );
}
