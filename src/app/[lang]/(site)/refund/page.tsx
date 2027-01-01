import type { Metadata } from "next";
import { PolicyPage } from "@/components/modules/Policy/PolicyPage";
import { refundCopy } from "@/copy/refund";
import { getCopy } from "@/lib/copy";
import { policyMeta } from "@/lib/policyMeta";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getCopy(refundCopy);
  return policyMeta(lang, "/refund", t);
}

export default async function RefundPage() {
  const { t } = await getCopy(refundCopy);
  return <PolicyPage path="/refund" policy={t} />;
}
