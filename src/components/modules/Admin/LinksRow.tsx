"use client";

import { forgetLinkAction } from "@/app/[lang]/admin/customers/_action";
import { ConfirmButton } from "@/components/shared/ConfirmButton";
import { SettingRow } from "@/components/shared/SettingRow";
import { formatNumber } from "@/lib/format";
import type { AdminWords } from "./adminWords";

/** Links in campaigns we let go out before. What they lead to can change, so each one can be taken back. */
export function LinksRow({ id, links, ...words }: AdminWords & { id: string; links: string[] }) {
  const { lang, t, errors } = words;
  return (
    <SettingRow title={t.links.title} text={t.links.text.replace("{count}", formatNumber(lang, links.length))} change={t.links.open} close={t.close}>
      {() => (
        <ul className="stack gap-3">
          {links.map((link) => (
            <li key={link} className="row justify-between gap-3">
              <span className="min-w-0 flex-[1_1_200px] break-all">{link}</span>
              <ConfirmButton
                {...{ lang, errors, about: link }}
                label={t.links.forget}
                sure={t.links.forgetSure}
                no={t.no}
                action={forgetLinkAction.bind(null, { id, link })}
              />
            </li>
          ))}
        </ul>
      )}
    </SettingRow>
  );
}
