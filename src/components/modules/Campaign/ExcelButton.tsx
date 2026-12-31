"use client";

import { everyoneAction } from "@/app/[lang]/dashboard/campaigns/_action";
import type { CampaignsCopy } from "@/copy/campaigns";
import type { ErrorsCopy } from "@/copy/errors";
import { useSubmit } from "@/hooks/useSubmit";
import { failureText } from "@/lib/failureText";
import { formatDateTime } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import type { CampaignSms } from "@/types/campaign.types";
import { callText } from "./callText";

interface ExcelButtonProps {
  lang: Lang;
  t: CampaignsCopy;
  errors: ErrorsCopy;
  id: string;
  hasCalls: boolean;
  /** What the file is called */
  name: string;
}

/** Downloads what happened with everyone. The file is made in the browser. */
export function ExcelButton({ lang, t, errors, id, hasCalls, name }: ExcelButtonProps) {
  const { pending, failure, submit } = useSubmit();

  const time = (value: string | null) => (value ? formatDateTime(lang, value) : "");
  const rowOf = (sms: CampaignSms) => [
    sms.name ?? "",
    sms.phone.replace(/^\+88/, ""),
    t.smsState[sms.status],
    time(sms.sentAt),
    sms.reply ? t.replies[sms.reply] : "",
    time(sms.repliedAt),
    ...(hasCalls ? [callText(lang, t, sms.call)] : []),
  ];

  const titles = [t.file.name, t.file.phone, t.file.sms, t.file.sentAt, t.file.reply, t.file.repliedAt, ...(hasCalls ? [t.file.call] : [])];

  const download = async (everyone: CampaignSms[]) => {
    const { writeExcel } = await import("@/lib/excelFile");
    const file = writeExcel([titles, ...everyone.map(rowOf)]);
    const address = URL.createObjectURL(new Blob([new Uint8Array(file)]));
    Object.assign(document.createElement("a"), { href: address, download: `${name}.xlsx` }).click();
    // Some browsers read the file only a moment after the click
    setTimeout(() => URL.revokeObjectURL(address), 60_000);
  };

  return (
    <>
      <button type="button" className="btn btn-white" disabled={pending} onClick={() => submit(() => everyoneAction({ id }), download)}>
        {t.download}
      </button>
      {failure && (
        <span role="alert" className="font-medium">
          {failureText(lang, errors, failure)}
        </span>
      )}
    </>
  );
}
