"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { saveRulesAction } from "@/app/[lang]/admin/campaigns/_action";
import { PasswordForm } from "@/components/shared/PasswordForm";
import type { Rule, RuleSwitch } from "@/types/admin.types";
import type { AdminWords } from "./adminWords";

/** Which campaigns wait for us. The password is asked for only once something was changed. */
export function RulesCard({ rules, ...words }: AdminWords & { rules: RuleSwitch[] }) {
  const router = useRouter();
  const { t } = words;
  const box = useRef<HTMLFieldSetElement>(null);
  const [off, setOff] = useState(rules.filter(({ on }) => !on).map(({ rule }) => rule));
  const [said, setSaid] = useState("");
  const isChanged = rules.some(({ rule, on }) => on === off.includes(rule));

  const turn = (rule: Rule) => {
    setSaid("");
    setOff(off.includes(rule) ? off.filter((one) => one !== rule) : [...off, rule]);
  };

  return (
    <section className="card stack gap-4 md:p-7">
      <div>
        <h2 className="t2">{t.rules.title}</h2>
        <p className="text-muted">{t.rules.text}</p>
      </div>
      <fieldset ref={box}>
        <legend className="sr-only">{t.rules.title}</legend>
        {rules.map(({ rule }) => (
          <label key={rule} className="check">
            <input type="checkbox" checked={!off.includes(rule)} onChange={() => turn(rule)} />
            {t.rules.names[rule]}
          </label>
        ))}
      </fieldset>
      {!said && isChanged && (
        <div className="well max-w-[520px] md:p-5">
          <PasswordForm
            {...words}
            submitLabel={t.rules.save}
            action={(read) => saveRulesAction({ off, password: read("password") })}
            onDone={() => {
              setSaid(t.rules.saved);
              // The button that was pressed is gone now
              box.current?.querySelector("input")?.focus();
              router.refresh();
            }}
          />
        </div>
      )}
      <p role="status" className="font-medium empty:sr-only">
        {said}
      </p>
      <p className="text-muted">{t.rules.api}</p>
    </section>
  );
}
