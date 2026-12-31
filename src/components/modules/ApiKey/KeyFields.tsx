import { Field } from "@/components/shared/Field";
import type { ApiKeysCopy } from "@/copy/apiKeys";
import { MAX_KEY_NAME } from "@/zod/apikey.validation";

/** What someone types about a key. Servers and limit count for a live key only. */
export interface KeyValues {
  name: string;
  allowedIps: string;
  dailyLimit: string;
}

interface KeyFieldsProps {
  t: ApiKeysCopy["form"];
  isLive: boolean;
  values: KeyValues;
  onChange: (values: KeyValues) => void;
  isWrong: (field: string) => boolean;
}

export function KeyFields({ t, isLive, values, onChange, isWrong }: KeyFieldsProps) {
  return (
    <>
      <Field
        label={t.name}
        name="keyName"
        autoComplete="off"
        maxLength={MAX_KEY_NAME}
        placeholder={t.nameHint}
        value={values.name}
        onChange={(event) => onChange({ ...values, name: event.target.value })}
        problem={isWrong("name") && t.nameProblem}
      />
      {isLive && (
        <>
          <Field
            label={t.ips}
            name="allowedIps"
            autoComplete="off"
            maxLength={600}
            placeholder="103.0.113.10"
            hint={t.ipsHint}
            value={values.allowedIps}
            onChange={(event) => onChange({ ...values, allowedIps: event.target.value })}
            problem={isWrong("allowedIps") && t.ipsProblem}
          />
          <Field
            label={t.limit}
            name="dailyLimit"
            inputMode="numeric"
            autoComplete="off"
            maxLength={12}
            hint={t.limitHint}
            value={values.dailyLimit}
            onChange={(event) => onChange({ ...values, dailyLimit: event.target.value })}
            problem={isWrong("dailyLimit") && t.limitProblem}
          />
        </>
      )}
    </>
  );
}
