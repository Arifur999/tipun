import { takeBackInviteAction } from "@/app/[lang]/dashboard/team/_action";
import { ConfirmButton } from "@/components/shared/ConfirmButton";
import { FocusOnChange } from "@/components/shared/FocusOnChange";
import { errorsCopy } from "@/copy/errors";
import { teamCopy } from "@/copy/team";
import { getCopy } from "@/lib/copy";
import { formatDateTime } from "@/lib/format";
import type { Team } from "@/types/team.types";
import { MemberRow } from "./MemberRow";

/** Everyone in the team, and who was invited. */
export async function TeamList({ team: { members, invites } }: { team: Team }) {
  const { lang, t } = await getCopy(teamCopy);
  const errors = errorsCopy[lang];
  return (
    <FocusOnChange value={[...members, ...invites].map(({ id, maySend }) => `${id}${maySend}`).join()} onlyWhenLost>
      <section className="card min-w-0 flex-[7_1_420px] md:p-7">
        <h2 className="t2 mb-3" data-focus tabIndex={-1}>
          {t.people}
        </h2>
        {members.length + invites.length === 0 && <p className="text-muted">{t.none}</p>}
        <ul>
          {members.map((member) => (
            <MemberRow key={member.id} lang={lang} t={t} errors={errors} member={member} />
          ))}
          {invites.map(({ id, name, phone, maySend, endsAt }) => (
            <li key={id} className="stack gap-3 border-t border-line py-4 last:pb-0">
              <div className="row justify-between gap-x-6 gap-y-2">
                <div className="min-w-0 flex-[1_1_220px]">
                  <h3 className="font-semibold break-words">{name}</h3>
                  <p className="num">{phone}</p>
                  <p className="text-muted">
                    {maySend ? t.maySend : t.mayNotSend}. {t.waiting.replace("{time}", formatDateTime(lang, endsAt))}
                  </p>
                </div>
                <span className="chip">{t.invited}</span>
              </div>
              <div className="row">
                <ConfirmButton
                  lang={lang}
                  errors={errors}
                  label={t.takeBack}
                  sure={t.takeBackSure}
                  no={t.no}
                  about={name}
                  action={takeBackInviteAction.bind(null, { id })}
                />
              </div>
            </li>
          ))}
        </ul>
      </section>
    </FocusOnChange>
  );
}
