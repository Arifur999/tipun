"use client";

import { useRouter } from "next/navigation";
import { allowAction } from "@/app/[lang]/admin/customers/_action";
import { PasswordForm } from "@/components/shared/PasswordForm";
import { formatDate, formatDateTime } from "@/lib/format";
import type { CustomerDetail } from "@/types/admin.types";
import type { AdminWords } from "./adminWords";

interface SuspendedCardProps extends AdminWords {
  customer: CustomerDetail;
  since: string;
}

/** Says that a customer is shut out or has left, and lets them back in with the password. */
export function SuspendedCard({ customer, since, ...words }: SuspendedCardProps) {
  const router = useRouter();
  const { lang, t } = words;
  const { id, closedAt, erasedAt, reopenUntil, canReopen } = customer;

  const leftText = () => {
    if (erasedAt) return t.leaving.isErased.replace("{date}", formatDate(lang, erasedAt));
    if (!canReopen) return t.leaving.isTooLate;
    return t.leaving.isText.replace("{date}", formatDateTime(lang, since)).replace("{until}", formatDate(lang, reopenUntil ?? since));
  };

  return (
    <section className="card row items-start gap-x-10 gap-y-5 border-2 border-ink md:p-7">
      <div className="stack min-w-0 flex-[3_1_340px] gap-2">
        <h2 className="t2" data-focus tabIndex={-1}>
          {closedAt ? t.leaving.isTitle : t.suspend.isTitle}
        </h2>
        <p>{closedAt ? leftText() : t.suspend.isText.replace("{date}", formatDateTime(lang, since))}</p>
      </div>
      {canReopen && (
        <div className="min-w-0 flex-[2_1_280px]">
          <PasswordForm
            {...words}
            submitLabel={t.suspend.allow}
            action={(read) => allowAction({ id, password: read("password") })}
            onDone={() => router.refresh()}
          />
        </div>
      )}
    </section>
  );
}
