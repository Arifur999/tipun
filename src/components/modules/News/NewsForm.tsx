"use client";

import { useState } from "react";
import { addNewsAction } from "@/app/[lang]/admin/news/_action";
import { Field } from "@/components/shared/Field";
import { PasswordForm } from "@/components/shared/PasswordForm";
import { SettingRow } from "@/components/shared/SettingRow";
import { TextBox } from "@/components/shared/TextBox";
import type { NewsCopy } from "@/copy/news";
import { MAX_NEWS, MAX_TITLE } from "@/zod/news.validation";
import type { AdminWords } from "../Admin/adminWords";

interface NewsFormProps extends AdminWords {
  news: NewsCopy["form"];
  /** The first and last moment the date field takes */
  times: { from: string; to: string };
}

/** Writes a notice to every customer. */
export function NewsForm({ news, times, ...words }: NewsFormProps) {
  const { t } = words;
  return (
    <section className="card md:p-7">
      <ul>
        <SettingRow title={news.title} heading="h2" text={null} change={t.write} close={t.close}>
          {(done) => <Form {...words} news={news} times={times} onDone={() => done(news.sent)} />}
        </SettingRow>
      </ul>
    </section>
  );
}

function Form({ news, times, onDone, ...words }: NewsFormProps & { onDone: () => void }) {
  // One number for this form, so sending it twice makes one notice
  const [id] = useState(() => crypto.randomUUID());
  return (
    <PasswordForm
      {...words}
      submitLabel={news.send}
      before={(isWrong) => (
        <>
          <Field label={news.bnTitle} name="bn.title" lang="bn" autoComplete="off" maxLength={MAX_TITLE} problem={isWrong("bn.title") && news.titleProblem} />
          <TextBox label={news.bnText} name="bn.text" lang="bn" rows={4} maxLength={MAX_NEWS} problem={isWrong("bn.text") && news.textProblem} />
          <Field
            label={news.enTitle}
            name="en.title"
            lang="en"
            autoComplete="off"
            maxLength={MAX_TITLE}
            hint={news.enHint}
            problem={isWrong("en.title") && news.titleProblem}
          />
          <TextBox label={news.enText} name="en.text" lang="en" rows={4} maxLength={MAX_NEWS} problem={isWrong("en.text") && news.textProblem} />
          <Field
            label={news.endsAt}
            name="endsAt"
            type="datetime-local"
            min={times.from}
            max={times.to}
            hint={news.endsAtHint}
            problem={isWrong("endsAt") && news.endsAtProblem}
          />
          <label className="check">
            <input type="checkbox" name="byMail" />
            <span>
              {news.byMail}
              <span className="hint block">{news.byMailHint}</span>
            </span>
          </label>
        </>
      )}
      action={(read) =>
        addNewsAction({
          id,
          bn: { title: read("bn.title"), text: read("bn.text") },
          en: { title: read("en.title"), text: read("en.text") },
          endsAt: read("endsAt"),
          byMail: read("byMail") !== "",
          password: read("password"),
        })
      }
      onDone={onDone}
    />
  );
}
