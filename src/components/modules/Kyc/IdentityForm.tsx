"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { submitIdentityAction } from "@/app/[lang]/dashboard/kyc/_action";
import { Field } from "@/components/shared/Field";
import { useSubmit } from "@/hooks/useSubmit";
import { failureText } from "@/lib/failureText";
import { PaperForm, type StepFormProps } from "./PaperForm";

/** The NID number is never filled in again: we show only its end, also to its owner. */
export function IdentityForm({ ownerName: before, ...props }: StepFormProps & { ownerName: string }) {
  const router = useRouter();
  const [ownerName, setOwnerName] = useState(before);
  const [nid, setNid] = useState("");
  const { pending, failure, submit, isWrong } = useSubmit();
  const t = props.t.identity;
  return (
    <PaperForm
      {...props}
      step="IDENTITY"
      title={t.title}
      problem={failure && !failure.fields?.length ? failureText(props.lang, props.errors, failure) : null}
      pending={pending}
      onSubmit={() =>
        submit(
          () => submitIdentityAction({ ownerName, nid }),
          () => router.refresh(),
        )
      }
    >
      <Field
        label={t.ownerName}
        name="ownerName"
        autoComplete="name"
        maxLength={80}
        value={ownerName}
        onChange={(event) => setOwnerName(event.target.value)}
        problem={isWrong("ownerName") && t.ownerNameProblem}
      />
      <Field
        label={t.nid}
        name="nid"
        inputMode="numeric"
        autoComplete="off"
        maxLength={30}
        hint={t.nidHint}
        value={nid}
        onChange={(event) => setNid(event.target.value)}
        problem={isWrong("nid") && t.nidProblem}
      />
    </PaperForm>
  );
}
