import { TickList } from "@/components/shared/TickList";
import { teamCopy } from "@/copy/team";
import { getCopy } from "@/lib/copy";

export async function WhoCanWhat() {
  const { t: copy } = await getCopy(teamCopy);
  const t = copy.who;
  const groups = [
    { title: t.all, points: t.allPoints },
    { title: t.send, points: t.sendPoints },
    { title: t.owner, points: t.ownerPoints },
  ];
  return (
    <aside className="card stack min-w-0 flex-[4_1_300px] gap-5 bg-mist md:p-7">
      <h2 className="t2">{t.title}</h2>
      {groups.map(({ title, points }) => (
        <div key={title} className="stack gap-3">
          <h3 className="font-semibold">{title}</h3>
          <TickList items={points} />
        </div>
      ))}
    </aside>
  );
}
