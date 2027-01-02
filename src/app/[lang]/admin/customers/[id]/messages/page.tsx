import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import { DataTable } from "@/components/shared/DataTable";
import { Pager, readPage } from "@/components/shared/Pager";
import { adminCopy } from "@/copy/admin";
import { askedHere } from "@/lib/askedHere";
import { getCopy } from "@/lib/copy";
import { formatDateTime, formatNumber } from "@/lib/format";
import { localHref } from "@/lib/i18n";
import { orNotFound } from "@/lib/orNotFound";
import { requireAdmin } from "@/lib/session";
import { adminService } from "@/services/admin.services";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(adminCopy);
  return { title: t.sent.title };
}

/** What one customer sent. Opening this page is written in the log, so links to it are plain ones that load nothing ahead. */
export default async function SentTextsPage({ params, searchParams }: PageProps<"/[lang]/admin/customers/[id]/messages">) {
  await requireAdmin();
  const [{ lang, t }, { id }, query] = await Promise.all([getCopy(adminCopy), params, searchParams]);
  // A link on another site must not write in the log for them
  if (!askedHere({ headers: await headers() })) redirect(localHref(lang, `/admin/customers/${encodeURIComponent(id)}`));
  const [customer, texts] = await orNotFound(Promise.all([adminService.customer(id), adminService.messages(id, readPage(query.page))]));
  return (
    <div className="stack gap-5">
      <div className="row justify-between gap-4">
        <div className="min-w-0">
          <h1 className="t1 break-words">{customer.name}</h1>
          <p className="max-w-[70ch] text-muted">{t.sent.text}</p>
        </div>
        <Link href={localHref(lang, `/admin/customers/${customer.id}`)} className="btn btn-white" prefetch={false}>
          {t.sent.back}
        </Link>
      </div>
      <section className="card stack min-w-0 gap-3">
        <h2 className="t2">{t.sent.title}</h2>
        {texts.total === 0 ? (
          <p className="text-muted">{t.sent.none}</p>
        ) : (
          <DataTable
            label={t.sent.title}
            columns={[{ name: t.sent.what }, { name: t.sent.from }, { name: t.sent.count, end: true }, { name: t.sent.last }]}
            rows={texts.items.map(({ text, campaign, count, lastAt }, index) => ({
              id: `${index}`,
              cells: [
                <span key="text" className="block max-w-[60ch] font-normal break-words whitespace-pre-wrap">
                  {text}
                </span>,
                campaign ?? t.sent.api,
                formatNumber(lang, count),
                formatDateTime(lang, lastAt),
              ],
            }))}
          />
        )}
        <Pager path={`/admin/customers/${customer.id}/messages`} page={texts.page} totalPage={texts.totalPage} />
      </section>
    </div>
  );
}
