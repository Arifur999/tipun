import Link from "next/link";
import { kycCopy } from "@/copy/kyc";
import { getCopy } from "@/lib/copy";
import { localHref } from "@/lib/i18n";
import { isOwner } from "@/lib/session";
import type { Me } from "@/types/auth.types";
import { AskOwner } from "../Team/AskOwner";

/** Says what is closed until the NID is checked, on every page where that matters. Nothing for everyone else. */
export async function KycNotice({ me }: { me: Me }) {
  if (me.business?.level !== "STARTER") return null;
  if (!isOwner(me)) return <AskOwner about="kyc" />;
  const { lang, t } = await getCopy(kycCopy);
  return (
    <section className="card ink on-dark row justify-between gap-x-6 gap-y-3">
      <div className="min-w-0 flex-[1_1_320px]">
        <h2 className="font-semibold">{t.notice.title}</h2>
        <p className="text-on-ink">{t.notice.text}</p>
      </div>
      <Link href={localHref(lang, "/dashboard/kyc")} className="btn btn-white">
        {t.notice.go}
      </Link>
    </section>
  );
}
