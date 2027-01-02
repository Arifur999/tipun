import type { Metadata } from "next";
import { KycNotice } from "@/components/modules/Kyc/KycNotice";
import { InviteCard } from "@/components/modules/Team/InviteCard";
import { TeamList } from "@/components/modules/Team/TeamList";
import { WhoCanWhat } from "@/components/modules/Team/WhoCanWhat";
import { errorsCopy } from "@/copy/errors";
import { teamCopy } from "@/copy/team";
import { getCopy } from "@/lib/copy";
import { requireOwner } from "@/lib/session";
import { teamService } from "@/services/team.services";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(teamCopy);
  return { title: t.title };
}

/** Who works in this account, and who of them may send. */
export default async function TeamPage() {
  const me = await requireOwner();
  const [{ lang, t }, team] = await Promise.all([getCopy(teamCopy), teamService.mine()]);
  const isFull = team.members.length + team.invites.length >= team.max;
  return (
    <div className="stack gap-5">
      <div>
        <h1 className="t1">{t.title}</h1>
        <p className="text-muted">{t.text}</p>
      </div>
      <KycNotice me={me} />
      {me.business?.level !== "STARTER" && <InviteCard lang={lang} t={t} errors={errorsCopy[lang]} max={isFull ? team.max : null} />}
      <div className="row items-start gap-5">
        <TeamList team={team} />
        <WhoCanWhat />
      </div>
    </div>
  );
}
