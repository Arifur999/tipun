import { Field } from "@/components/shared/Field";
import type { CampaignsCopy } from "@/copy/campaigns";
import type { QuickStart, StartTimes } from "@/lib/dhakaTime";

export type When = "now" | QuickStart | "other";

interface StartPickerProps {
  t: CampaignsCopy["form"];
  times: StartTimes;
  when: When;
  onWhen: (when: When) => void;
  /** What the date field says, for "another time" */
  other: string;
  onOther: (value: string) => void;
  problem?: string | false;
}

export function StartPicker({ t, times, when, onWhen, other, onOther, problem }: StartPickerProps) {
  const choices: When[] = ["now", ...(times.hasNoon ? (["noon"] as const) : []), "tomorrow", "other"];
  return (
    <section className="card stack gap-3.5">
      <h2 className="t2" id="when-to-start">
        {t.start}
      </h2>
      <div className="seg self-start" role="group" aria-labelledby="when-to-start">
        {choices.map((choice) => (
          <button key={choice} type="button" aria-pressed={choice === when} onClick={() => onWhen(choice)}>
            {t.times[choice]}
          </button>
        ))}
      </div>
      {when === "other" && (
        <div className="max-w-[280px]">
          <Field
            label={t.pickTime}
            name="startAt"
            type="datetime-local"
            min={times.from}
            max={times.to}
            value={other}
            onChange={(event) => onOther(event.target.value)}
            problem={problem}
          />
        </div>
      )}
      <p className="text-muted">{t.night}</p>
    </section>
  );
}
