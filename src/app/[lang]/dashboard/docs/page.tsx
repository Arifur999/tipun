import type { Metadata } from "next";
import { DocsGuide } from "@/components/modules/Docs/DocsGuide";
import { docsCopy } from "@/copy/docs";
import { getCopy } from "@/lib/copy";
import { requireMe } from "@/lib/session";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(docsCopy);
  return { title: t.pageTitle };
}

export default async function PanelDocsPage() {
  await requireMe();
  return <DocsGuide titleClass="t1" />;
}
