import type { Metadata } from "next";
import { PolicyPage } from "@/components/modules/Policy/PolicyPage";
import { termsCopy } from "@/copy/terms";
import { getCopy } from "@/lib/copy";
import { policyMeta } from "@/lib/policyMeta";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getCopy(termsCopy);
  return policyMeta(lang, "/terms", t);
}

export default async function TermsPage() {
  const { t } = await getCopy(termsCopy);
  return <PolicyPage path="/terms" policy={t} />;
}
