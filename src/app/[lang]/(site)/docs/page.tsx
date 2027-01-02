import type { Metadata } from "next";
import { DocsGuide } from "@/components/modules/Docs/DocsGuide";
import { docsCopy } from "@/copy/docs";
import { getCopy } from "@/lib/copy";
import { pageMeta } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getCopy(docsCopy);
  return pageMeta(lang, "/docs", t.pageTitle, t.description);
}

export default function DocsPage() {
  return (
    <div className="wrap pb-24">
      <DocsGuide titleClass="d2" />
    </div>
  );
}
