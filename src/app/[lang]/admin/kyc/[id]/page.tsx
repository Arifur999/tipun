import type { Metadata } from "next";
import Link from "next/link";
import { getAdminWords } from "@/components/modules/Admin/adminWords";
import { CheckChip } from "@/components/modules/Admin/CheckChip";
import { DecideCard } from "@/components/modules/Admin/DecideCard";
import { PaperList } from "@/components/modules/Admin/PaperList";
import { paperNames } from "@/components/modules/Admin/paperNames";
import { SameNid } from "@/components/modules/Admin/SameNid";
import { ShowNid } from "@/components/modules/Admin/ShowNid";
import { Facts } from "@/components/shared/Facts";
import { adminCopy } from "@/copy/admin";
import { panelCopy } from "@/copy/panel";
import { getCopy } from "@/lib/copy";
import { formatDate, formatDateTime, formatNumber } from "@/lib/format";
import { localHref } from "@/lib/i18n";
import { orNotFound } from "@/lib/orNotFound";
import { requireAdmin } from "@/lib/session";
import { adminService } from "@/services/admin.services";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(adminCopy);
  return { title: t.menu.kyc };
}

/** One step of one customer: what they typed, their papers and the decision. */
export default async function CheckPage({ params }: PageProps<"/[lang]/admin/kyc/[id]">) {
  await requireAdmin();
  const [words, { id }] = await Promise.all([getAdminWords(), params]);
  const { lang, t } = words;
  const check = await orNotFound(adminService.check(id));
  const { business, person, papers, status, step, submittedAt, decidedAt, decidedBy, reason } = check;
  const kind = panelCopy[lang].kinds[business.kind];
  const nid = person && t.kyc.nidMasked.replace("{ending}", person.nidEnding).replace("{length}", formatNumber(lang, person.nidLength));
  const decided =
    decidedAt && (decidedBy ? t.kyc.decided.replace("{name}", () => decidedBy) : t.kyc.decidedOnly).replace("{date}", formatDateTime(lang, decidedAt));
  return (
    <div className="stack gap-5">
      <div className="row justify-between gap-4">
        <div className="min-w-0">
          <h1 className="t1 break-words">{business.name}</h1>
          <p className="text-muted">{t.kyc.since.replace("{kind}", kind).replace("{date}", formatDate(lang, business.createdAt))}</p>
        </div>
        <Link href={localHref(lang, "/admin/kyc")} className="btn btn-white">
          {t.kyc.all}
        </Link>
      </div>
      {check.sameNid.length > 0 && <SameNid others={check.sameNid} />}
      <section className="card md:p-7">
        <div className="row mb-3 justify-between gap-3">
          <h2 className="t2">{t.kyc.steps[step]}</h2>
          <CheckChip t={t} status={status} />
        </div>
        <Facts
          rows={[
            ...(papers
              ? [
                  { name: t.kyc.businessName, value: papers.businessName },
                  { name: t.kyc.senderName, value: papers.senderName ?? t.kyc.noSender },
                ]
              : []),
            ...(person ? [{ name: t.kyc.ownerName, value: person.ownerName }] : []),
            // Only the step with the NID gives out the whole number
            ...(nid ? [{ name: t.kyc.nid, value: step === "IDENTITY" ? <ShowNid {...words} id={id} masked={nid} /> : nid }] : []),
            ...(submittedAt ? [{ name: t.kyc.handedIn, value: formatDateTime(lang, submittedAt) }] : []),
          ]}
        />
      </section>
      <PaperList lang={lang} t={t.kyc} names={paperNames(lang)} checkId={id} files={check.files} />
      {status === "WAITING" && submittedAt && <DecideCard {...words} id={id} submittedAt={submittedAt} />}
      {decided && (
        <section className="card stack gap-1 md:p-7">
          <p className="font-semibold">{decided}</p>
          {reason && (
            <p className="break-words">
              {t.kyc.reasonWas}: {reason}
            </p>
          )}
        </section>
      )}
    </div>
  );
}
