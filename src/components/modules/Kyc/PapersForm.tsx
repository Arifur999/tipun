"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { submitPapersAction } from "@/app/[lang]/dashboard/kyc/_action";
import { Field } from "@/components/shared/Field";
import { useSubmit } from "@/hooks/useSubmit";
import { failureText } from "@/lib/failureText";
import { formatNumber } from "@/lib/format";
import { MAX_SENDER, type PapersInput } from "@/zod/kyc.validation";
import { PaperForm, type StepFormProps } from "./PaperForm";

/** Phone networks take only these letters */
const forSender = (text: string) => text.replace(/[^A-Za-z0-9 ]/g, "").slice(0, MAX_SENDER);

export function PapersForm({ first, ...props }: StepFormProps & { first: PapersInput }) {
  const router = useRouter();
  const [values, setValues] = useState(first);
  const { pending, failure, submit, isWrong } = useSubmit();
  const { lang } = props;
  const t = props.t.papers;
  return (
    <PaperForm
      {...props}
      step="PAPERS"
      title={t.title}
      note={t.optional}
      problem={failure && !failure.fields?.length ? failureText(lang, props.errors, failure) : null}
      pending={pending}
      onSubmit={() =>
        submit(
          () => submitPapersAction(values),
          () => router.refresh(),
        )
      }
    >
      <Field
        label={t.businessName}
        name="businessName"
        autoComplete="organization"
        maxLength={80}
        value={values.businessName}
        onChange={(event) => setValues({ ...values, businessName: event.target.value })}
        problem={isWrong("businessName") && t.businessNameProblem}
      />
      <Field
        label={t.senderName}
        name="senderName"
        autoComplete="off"
        hint={t.senderHint.replace("{max}", formatNumber(lang, MAX_SENDER)).replace("{count}", formatNumber(lang, values.senderName.length))}
        value={values.senderName}
        onChange={(event) => setValues({ ...values, senderName: forSender(event.target.value) })}
        problem={isWrong("senderName") && t.senderProblem}
      />
    </PaperForm>
  );
}
