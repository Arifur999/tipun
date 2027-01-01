import { getAdminWords } from "@/components/modules/Admin/adminWords";
import { AllStopped } from "@/components/modules/Admin/AllStopped";
import { LookNow } from "@/components/modules/Admin/LookNow";
import { MoneyToday } from "@/components/modules/Admin/MoneyToday";
import { TopSenders } from "@/components/modules/Admin/TopSenders";
import { WeekCard } from "@/components/modules/Admin/WeekCard";
import { ConfirmButton } from "@/components/shared/ConfirmButton";
import { FocusOnChange } from "@/components/shared/FocusOnChange";
import { formatDate } from "@/lib/format";
import { requireAdmin } from "@/lib/session";
import { adminService } from "@/services/admin.services";
import { stopAllAction } from "./_action";

/** How today goes, what waits for a decision and the button that stops everything. */
export default async function TodayPage() {
  await requireAdmin();
  const [words, today] = await Promise.all([getAdminWords(), adminService.today()]);
  const { lang, t, errors } = words;
  const newest = today.days.at(-1);
  return (
    <div className="stack gap-5">
      <FocusOnChange value={today.stoppedAt}>
        <div className="row justify-between gap-4">
          <div className="min-w-0">
            <h1 className="t1">{t.menu.today}</h1>
            {newest && <p className="text-muted">{formatDate(lang, newest.day)}</p>}
          </div>
          {!today.stoppedAt && (
            <div data-focus tabIndex={-1}>
              <ConfirmButton lang={lang} errors={errors} label={t.today.stop} sure={t.today.stopSure} no={t.no} action={stopAllAction} />
            </div>
          )}
        </div>
        {today.stoppedAt && <AllStopped {...words} stoppedAt={today.stoppedAt} />}
      </FocusOnChange>
      <div className="row items-stretch gap-5">
        {newest && <MoneyToday today={newest} costUnknown={today.costUnknown} />}
        <LookNow waiting={today.waiting} signupsFull={today.signupsFull} />
      </div>
      <div className="row items-stretch gap-5">
        <WeekCard days={today.days} costUnknown={today.costUnknown} />
        <TopSenders top={today.top} />
      </div>
    </div>
  );
}
