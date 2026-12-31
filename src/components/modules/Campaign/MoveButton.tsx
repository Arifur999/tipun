"use client";

import { useRouter } from "next/navigation";
import { moveCampaignAction } from "@/app/[lang]/dashboard/campaigns/_action";
import type { CampaignsCopy } from "@/copy/campaigns";
import type { ErrorsCopy } from "@/copy/errors";
import { useSubmit } from "@/hooks/useSubmit";
import { isSecondClick } from "@/lib/doubleClick";
import { failureText } from "@/lib/failureText";
import type { Lang } from "@/lib/i18n";

/** Pauses a campaign, or lets it go on. */
export function MoveButton({ lang, t, errors, id, paused }: { lang: Lang; t: CampaignsCopy; errors: ErrorsCopy; id: string; paused: boolean }) {
  const router = useRouter();
  const { pending, failure, submit } = useSubmit();
  return (
    <>
      <button
        type="button"
        className="btn btn-white"
        disabled={pending}
        onClick={(event) =>
          !isSecondClick(event) &&
          submit(
            () => moveCampaignAction({ id, to: paused ? "ACTIVE" : "PAUSED" }),
            () => router.refresh(),
          )
        }
      >
        {paused ? t.resume : t.pause}
      </button>
      {failure && (
        <span role="alert" className="font-medium">
          {failureText(lang, errors, failure)}
        </span>
      )}
    </>
  );
}
