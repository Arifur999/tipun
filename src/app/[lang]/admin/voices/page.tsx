import type { Metadata } from "next";
import { getAdminWords } from "@/components/modules/Admin/adminWords";
import { VoiceCard } from "@/components/modules/Admin/VoiceCard";
import { FocusOnChange } from "@/components/shared/FocusOnChange";
import { Pager, readPage } from "@/components/shared/Pager";
import { readTab, Tabs } from "@/components/shared/Tabs";
import { adminCopy } from "@/copy/admin";
import { getCopy } from "@/lib/copy";
import { requireAdmin } from "@/lib/session";
import { adminService } from "@/services/admin.services";
import { VOICE_TABS } from "@/types/admin.types";

const PATH = "/admin/voices";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(adminCopy);
  return { title: t.menu.voices };
}

/** Recordings that nobody has listened to yet, and the ones calls may play. */
export default async function VoicesToHearPage({ searchParams }: PageProps<"/[lang]/admin/voices">) {
  await requireAdmin();
  const query = await searchParams;
  const tab = readTab(VOICE_TABS, query.tab);
  const [words, voices] = await Promise.all([getAdminWords(), adminService.voices(tab, readPage(query.page))]);
  const { t } = words;
  return (
    <FocusOnChange value={voices.total} onlyWhenLost>
      <div className="stack gap-5">
        <div>
          <h1 className="t1" data-focus tabIndex={-1}>
            {t.menu.voices}
          </h1>
          <p className="text-muted">{t.voices.text}</p>
        </div>
        <aside className="card stack gap-2 bg-mist md:p-7">
          <h2 className="t2">{t.voices.look}</h2>
          <ul className="list-disc space-y-1.5 pl-5">
            {t.voices.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </aside>
        <div className="row *:bg-paper">
          <Tabs label={t.tabsLabel} path={PATH} tabs={VOICE_TABS} names={t.voices.tabs} open={tab} />
        </div>
        {voices.total === 0 && <p className="card text-muted">{t.voices.none[tab]}</p>}
        {voices.items.map((voice) => (
          <VoiceCard key={voice.id} {...words} voice={voice} isApproved={tab === "approved"} />
        ))}
        <Pager path={PATH} page={voices.page} totalPage={voices.totalPage} query={tab === "waiting" ? undefined : { tab }} />
      </div>
    </FocusOnChange>
  );
}
