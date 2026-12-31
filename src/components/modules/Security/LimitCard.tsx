"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { setLimitAction } from "@/app/[lang]/dashboard/security/_action";
import { Field } from "@/components/shared/Field";
import { PasswordField } from "@/components/shared/PasswordField";
import { useFocusProblem } from "@/hooks/useFocusProblem";
import { useSubmit } from "@/hooks/useSubmit";
import { failureText } from "@/lib/failureText";
import { formatMoney } from "@/lib/format";
import type { Safety } from "@/types/security.types";
import type { SecurityWords } from "./securityWords";

/** The most this customer spends in a day. The password is asked for only once the amount was changed. */
export function LimitCard({ lang, t, errors, safety }: SecurityWords & { safety: Safety }) {
  const router = useRouter();
  const current = safety.dailyLimit ? String(Number(safety.dailyLimit)) : "";
  const [amount, setAmount] = useState(current);
  const [said, setSaid] = useState("");
  const { pending, failure, submit, isWrong } = useSubmit();
  const form = useFocusProblem(failure);
  const isPasswordWrong = failure?.code === "WRONG_PASSWORD";
  const spent = formatMoney(lang, safety.spentToday);

  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const password = String(new FormData(event.currentTarget).get("password") ?? "");
    submit(
      () => setLimitAction({ dailyLimit: amount, password }),
      () => {
        setSaid(amount.trim() ? t.limit.saved : t.limit.removed);
        // The password box and the button are gone now
        form.current?.querySelector<HTMLElement>('[name="dailyLimit"]')?.focus();
        router.refresh();
      },
    );
  };

  return (
    <section className="card ink on-dark stack min-w-0 flex-[5_1_300px] gap-4 md:p-7">
      <h2 className="t2">{t.limit.title}</h2>
      <p className="text-lg font-semibold">
        {safety.dailyLimit
          ? t.limit.of.replace("{spent}", spent).replace("{limit}", formatMoney(lang, safety.dailyLimit))
          : t.limit.spent.replace("{spent}", spent)}
      </p>
      <form ref={form} method="post" onSubmit={save} noValidate className="stack gap-4">
        <Field
          label={t.limit.label}
          name="dailyLimit"
          inputMode="numeric"
          autoComplete="off"
          maxLength={12}
          hint={t.limit.hint}
          value={amount}
          onChange={(event) => {
            setAmount(event.target.value);
            setSaid("");
          }}
          problem={isWrong("dailyLimit") && t.limit.problem}
        />
        {!said && amount.trim() !== current && (
          <>
            <PasswordField
              label={t.password}
              name="password"
              autoComplete="current-password"
              showLabel={t.showPassword}
              problem={isPasswordWrong ? t.passwordWrong : isWrong("password") && t.passwordProblem}
            />
            {failure && !failure.fields?.length && !isPasswordWrong && (
              <p role="alert" className="font-medium">
                {failureText(lang, errors, failure)}
              </p>
            )}
            <button type="submit" className="btn btn-white self-start" disabled={pending}>
              {t.limit.save}
            </button>
          </>
        )}
      </form>
      <p role="status" className="font-medium empty:sr-only">
        {said}
      </p>
      <p className="text-on-ink">{t.limit.text}</p>
    </section>
  );
}
