import type { Metadata } from "next";
import { DoneCard } from "@/components/modules/Kyc/DoneCard";
import { IdentityForm } from "@/components/modules/Kyc/IdentityForm";
import { KycSteps } from "@/components/modules/Kyc/KycSteps";
import { PapersForm } from "@/components/modules/Kyc/PapersForm";
import { WaitingCard } from "@/components/modules/Kyc/WaitingCard";
import { ConfirmNotice } from "@/components/modules/Panel/ConfirmNotice";
import { errorsCopy } from "@/copy/errors";
import { kycCopy } from "@/copy/kyc";
import { panelCopy } from "@/copy/panel";
import { getCopy } from "@/lib/copy";
import { requireOwner } from "@/lib/session";
import { kycService } from "@/services/kyc.services";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(kycCopy);
  return { title: t.title };
}

export default async function KycPage() {
  const me = await requireOwner();
  const [{ lang, t }, kyc] = await Promise.all([getCopy(kycCopy), kycService.mine()]);
  const shared = { lang, t, errors: errorsCopy[lang] };
  const { IDENTITY: identity, PAPERS: papers } = kyc;
  const isIdentityOpen = identity.status === "OPEN" || identity.status === "SENT_BACK";
  const isPapersOpen = papers.status === "OPEN" || papers.status === "SENT_BACK";
  return (
    <div className="stack gap-5">
      <div>
        <h1 className="t1">{t.title}</h1>
        <p className="text-muted">{t.text}</p>
      </div>
      <KycSteps t={t} kyc={kyc} emailVerified={me.emailVerified} />
      {!me.emailVerified && <ConfirmNotice lang={lang} t={panelCopy[lang]} errors={errorsCopy[lang]} email={me.email} />}
      <div className="row items-start gap-5">
        <div className="stack min-w-0 flex-[7_1_420px] gap-5">
          {identity.status === "APPROVED" && papers.status === "APPROVED" && <DoneCard t={t} kyc={kyc} senderName={me.business?.senderName ?? null} />}
          {identity.status === "WAITING" && <WaitingCard {...shared} step="IDENTITY" />}
          {me.emailVerified && isIdentityOpen && (
            <IdentityForm {...shared} files={identity.files} reason={identity.reason} ownerName={identity.details?.ownerName ?? ""} />
          )}
          {papers.status === "WAITING" && <WaitingCard {...shared} step="PAPERS" />}
          {!isIdentityOpen && isPapersOpen && (
            <PapersForm
              {...shared}
              files={papers.files}
              reason={papers.reason}
              first={{ businessName: papers.details?.businessName ?? me.business?.name ?? "", senderName: papers.details?.senderName ?? "" }}
            />
          )}
        </div>
        <aside className="card stack min-w-0 flex-[4_1_260px] gap-3 bg-mist">
          <h2 className="t2">{t.keep.title}</h2>
          <ul className="list-disc space-y-2 pl-5">
            {t.keep.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
