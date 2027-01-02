import type { Metadata } from "next";
import { getAdminWords } from "@/components/modules/Admin/adminWords";
import { NewsForm } from "@/components/modules/News/NewsForm";
import { NewsList } from "@/components/modules/News/NewsList";
import { readPage } from "@/components/shared/Pager";
import { newsCopy } from "@/copy/news";
import { getCopy } from "@/lib/copy";
import { startTimes } from "@/lib/dhakaTime";
import { requireAdmin } from "@/lib/session";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(newsCopy);
  return { title: t.title };
}

/** Tells every customer something, such as new prices or a planned break. */
export default async function NewsPage({ searchParams }: PageProps<"/[lang]/admin/news">) {
  await requireAdmin();
  const [words, { page }] = await Promise.all([getAdminWords(), searchParams]);
  const t = newsCopy[words.lang];
  return (
    <div className="stack gap-5">
      <div>
        <h1 className="t1">{t.title}</h1>
        <p className="text-muted">{t.text}</p>
      </div>
      <NewsForm {...words} news={t.form} times={startTimes()} />
      <NewsList page={readPage(page)} />
    </div>
  );
}
