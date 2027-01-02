"use client";

import { useRouter } from "next/navigation";
import { allowMemberAction, removeMemberAction, stopMemberAction } from "@/app/[lang]/dashboard/team/_action";
import { ActionButton } from "@/components/shared/ActionButton";
import { ConfirmButton } from "@/components/shared/ConfirmButton";
import { PasswordForm } from "@/components/shared/PasswordForm";
import type { ErrorsCopy } from "@/copy/errors";
import type { TeamCopy } from "@/copy/team";
import { useUntilLeave } from "@/hooks/useUntilLeave";
import { formatDate } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import type { Member } from "@/types/team.types";

interface MemberRowProps {
  lang: Lang;
  t: TeamCopy;
  errors: ErrorsCopy;
  member: Member;
}

/** One person in the team. Letting them send asks for the password, because then they can spend the balance. */
export function MemberRow({ member, ...words }: MemberRowProps) {
  const router = useRouter();
  const [open, setOpen] = useUntilLeave(false);
  const { lang, t, errors } = words;
  const { id, name, phone, maySend, joinedAt } = member;
  return (
    <li className="stack gap-3 border-t border-line py-4 last:pb-0">
      <div className="row justify-between gap-x-6 gap-y-2">
        <div className="min-w-0 flex-[1_1_220px]">
          <h3 className="font-semibold break-words">{name}</h3>
          <p className="num">{phone}</p>
          <p className="text-muted">{t.joined.replace("{date}", formatDate(lang, joinedAt))}</p>
        </div>
        <span className={`chip ${maySend ? "chip-ink" : "chip-line"}`}>{maySend ? t.maySend : t.mayNotSend}</span>
      </div>
      <div className="row gap-2.5">
        {maySend ? (
          <ActionButton lang={lang} errors={errors} label={t.stop} about={name} action={stopMemberAction.bind(null, { id })} />
        ) : (
          <button
            type="button"
            className="btn btn-white"
            aria-expanded={open}
            aria-label={`${open ? t.close : t.allow}: ${name}`}
            onClick={() => setOpen(!open)}
          >
            {open ? t.close : t.allow}
          </button>
        )}
        <ConfirmButton lang={lang} errors={errors} label={t.remove} sure={t.removeSure} no={t.no} about={name} action={removeMemberAction.bind(null, { id })} />
      </div>
      {open && !maySend && (
        <div className="well stack gap-4 md:p-5">
          <p>{t.allowText}</p>
          <PasswordForm
            {...words}
            submitLabel={t.allow}
            action={(read) => allowMemberAction({ id, password: read("password") })}
            onDone={() => {
              setOpen(false);
              router.refresh();
            }}
          />
        </div>
      )}
    </li>
  );
}
