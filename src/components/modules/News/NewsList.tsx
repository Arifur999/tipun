import { endNewsAction } from "@/app/[lang]/admin/news/_action";
import { getAdminWords } from "@/components/modules/Admin/adminWords";
import { ConfirmButton } from "@/components/shared/ConfirmButton";
import { FocusOnChange } from "@/components/shared/FocusOnChange";
import { Pager } from "@/components/shared/Pager";
import { newsCopy } from "@/copy/news";
import { formatDate, formatDateTime, formatNumber } from "@/lib/format";
import { newsService } from "@/services/news.services";
import type { NewsDetail } from "@/types/news.types";

/** Every notice so far, newest first. One that still shows can be ended. */
export async function NewsList({ page }: { page: number }) {
  const [{ lang, t, errors }, news] = await Promise.all([getAdminWords(), newsService.all(page)]);
  const { list } = newsCopy[lang];
  const now = new Date().toISOString();
  const isOn = ({ endsAt }: NewsDetail) => !endsAt || endsAt > now;
  const factsOf = ({ createdAt, endsAt, mail }: NewsDetail) => [
    formatDate(lang, createdAt),
    endsAt ? list.until.replace("{date}", formatDateTime(lang, endsAt)) : list.open,
    ...(mail ? [(mail.isDone ? list.mailed : list.mailing).replace("{count}", formatNumber(lang, mail.sent))] : []),
  ];
  return (
    <FocusOnChange value={news.items.filter(isOn).length} onlyWhenLost>
      <section className="card stack min-w-0 gap-4 md:p-7">
        <h2 className="t2 outline-none" data-focus tabIndex={-1}>
          {news.total > 0 ? list.title : list.none}
        </h2>
        {news.items.map((one) => (
          <article key={one.id} className="stack gap-2 border-t border-line pt-4">
            <div className="row justify-between gap-3">
              <h3 className="min-w-0 font-semibold break-words">{one.bn.title}</h3>
              <span className={`chip ${isOn(one) ? "chip-ink" : ""}`.trim()}>{isOn(one) ? list.on : list.over}</span>
            </div>
            <p className="break-words whitespace-pre-line">{one.bn.text}</p>
            {one.en && (
              <p lang="en" className="break-words whitespace-pre-line text-muted">
                <strong>{one.en.title}</strong>
                <br />
                {one.en.text}
              </p>
            )}
            <p className="text-muted">{factsOf(one).join(", ")}</p>
            {isOn(one) && (
              <ConfirmButton
                lang={lang}
                errors={errors}
                label={list.end}
                sure={list.sure}
                no={t.no}
                about={one.bn.title}
                action={endNewsAction.bind(null, { id: one.id })}
              />
            )}
          </article>
        ))}
        <Pager path="/admin/news" page={news.page} totalPage={news.totalPage} />
      </section>
    </FocusOnChange>
  );
}
