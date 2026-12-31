import Link from "next/link";
import { siteCopy } from "@/copy/site";
import { getCopy } from "@/lib/copy";
import { formatNumber } from "@/lib/format";
import { localHref } from "@/lib/i18n";

interface PagerProps {
  path: string;
  page: number;
  totalPage: number;
  /** The search or tab that is open, so the next page keeps it */
  query?: Record<string, string>;
  /** The id of the list, when it is not at the top of the page */
  at?: string;
}

/** The other pages of a list. Nothing at all when one page holds everything. */
export async function Pager({ path, page, totalPage, query, at }: PagerProps) {
  const { lang, t } = await getCopy(siteCopy);
  if (totalPage <= 1 && page === 1) return null;
  const href = (to: number) => `${localHref(lang, path)}?${new URLSearchParams({ ...query, page: String(to) })}${at ? `#${at}` : ""}`;
  return (
    <nav aria-label={t.pager.label} className="row justify-between gap-3 border-t border-line pt-4">
      <span className="text-muted">{t.pager.where.replace("{page}", formatNumber(lang, page)).replace("{total}", formatNumber(lang, totalPage))}</span>
      <span className="row gap-2">
        {page > 1 && (
          <Link href={href(Math.min(page - 1, totalPage))} className="btn btn-white" prefetch={false}>
            {t.pager.previous}
          </Link>
        )}
        {page < totalPage && (
          <Link href={href(page + 1)} className="btn btn-white" prefetch={false}>
            {t.pager.next}
          </Link>
        )}
      </span>
    </nav>
  );
}

/** ?page=2 from the address. Anything odd is the first page. */
export function readPage(value: string | string[] | undefined) {
  const page = Number(value);
  return Number.isInteger(page) && page > 0 && page <= 10_000 ? page : 1;
}
