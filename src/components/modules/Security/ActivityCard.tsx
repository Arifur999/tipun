import { DataTable } from "@/components/shared/DataTable";
import { Pager } from "@/components/shared/Pager";
import { securityCopy, type SecurityCopy } from "@/copy/security";
import { getCopy } from "@/lib/copy";
import { deviceName } from "@/lib/deviceName";
import { formatDateTime } from "@/lib/format";
import { safetyService } from "@/services/safety.services";

type KnownAction = keyof SecurityCopy["activity"]["actions"];

/** Everything that was done in this account, newest first. */
export async function ActivityCard({ page }: { page: number }) {
  const { lang, t: copy } = await getCopy(securityCopy);
  const t = copy.activity;
  const { items, totalPage } = await safetyService.activity(page);
  return (
    <section id="activity" className="card stack min-w-0 gap-3">
      <h2 className="t2">{t.title}</h2>
      {items.length === 0 ? (
        <p className="text-muted">{t.none}</p>
      ) : (
        <DataTable
          label={t.title}
          columns={[{ name: t.what }, { name: t.who }, { name: t.where }, { name: t.when }]}
          rows={items.map(({ id, action, by, name, ip, userAgent, at }) => ({
            id,
            cells: [
              t.actions[action as KnownAction] ?? t.other,
              <span key="who" className="break-words">
                {by === "TEAM" ? name : t.by[by]}
              </span>,
              [deviceName(userAgent), ip].filter(Boolean).join(", ") || "-",
              formatDateTime(lang, at),
            ],
          }))}
        />
      )}
      <Pager path="/dashboard/security" page={page} totalPage={totalPage} at="activity" />
    </section>
  );
}
