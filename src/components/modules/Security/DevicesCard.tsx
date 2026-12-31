import { logOutOneAction, logOutOthersAction } from "@/app/[lang]/dashboard/security/_action";
import { ConfirmButton } from "@/components/shared/ConfirmButton";
import { FocusOnChange } from "@/components/shared/FocusOnChange";
import { errorsCopy } from "@/copy/errors";
import { securityCopy } from "@/copy/security";
import { getCopy } from "@/lib/copy";
import { deviceName } from "@/lib/deviceName";
import { formatDateTime, formatNumber } from "@/lib/format";
import type { Account } from "@/types/security.types";

export async function DevicesCard({ account: { devices, remembered } }: { account: Account }) {
  const { lang, t } = await getCopy(securityCopy);
  const isAlone = devices.length === 1;
  const shared = { lang, errors: errorsCopy[lang], no: t.no };
  return (
    <FocusOnChange value={devices.length + remembered} onlyWhenLost>
      <section className="card stack min-w-0 gap-4 md:p-7">
        <h2 className="t2" data-focus tabIndex={-1}>
          {t.devices.title}
        </h2>
        <ul>
          {devices.map(({ id, userAgent, ip, since, isThis }) => {
            const name = deviceName(userAgent) ?? t.devices.unknown;
            return (
              <li key={id} className="row justify-between gap-x-6 gap-y-3 border-t border-line py-4 first:border-0 first:pt-0 last:pb-0">
                <div className="min-w-0 flex-[1_1_240px]">
                  <h3 className="font-semibold">{name}</h3>
                  <p className="break-words text-muted">
                    {[t.devices.since.replace("{date}", formatDateTime(lang, since)), ip && `IP ${ip}`].filter(Boolean).join(", ")}
                  </p>
                </div>
                {isThis ? (
                  <span className="chip chip-ink">{t.devices.here}</span>
                ) : (
                  <ConfirmButton {...shared} label={t.devices.out} sure={t.devices.outSure} about={name} action={logOutOneAction.bind(null, { id })} />
                )}
              </li>
            );
          })}
        </ul>
        {(!isAlone || remembered > 0) && (
          <div className="row justify-between gap-x-6 gap-y-3 border-t border-line pt-4">
            <p className="min-w-0 flex-[1_1_240px] text-muted">
              {!isAlone && t.devices.odd} {remembered > 0 && t.devices.remembered.replace("{count}", formatNumber(lang, remembered))}
            </p>
            <ConfirmButton
              {...shared}
              label={isAlone ? t.devices.forget : t.devices.outAll}
              sure={isAlone ? t.devices.forgetSure : t.devices.outAllSure}
              action={logOutOthersAction}
            />
          </div>
        )}
      </section>
    </FocusOnChange>
  );
}
