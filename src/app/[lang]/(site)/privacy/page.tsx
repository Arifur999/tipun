import type { Metadata } from "next";
import { PolicyPage } from "@/components/modules/Policy/PolicyPage";
import { privacyCopy } from "@/copy/privacy";
import { getCopy } from "@/lib/copy";
import { policyMeta } from "@/lib/policyMeta";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getCopy(privacyCopy);
  return policyMeta(lang, "/privacy", t);
}

export default async function PrivacyPage() {
  const { t } = await getCopy(privacyCopy);
  return <PolicyPage path="/privacy" policy={t} />;
}
