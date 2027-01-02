import { teamCopy, type TeamCopy } from "@/copy/team";
import { getCopy } from "@/lib/copy";

/** For someone in the team, in the place of something only the owner or people who may send can do. */
export async function AskOwner({ about }: { about: keyof TeamCopy["askOwner"] }) {
  const { t } = await getCopy(teamCopy);
  return <p className="card">{t.askOwner[about]}</p>;
}
