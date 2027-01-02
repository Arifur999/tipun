import { closeNewsAction } from "@/app/[lang]/dashboard/_action";
import { ActionButton } from "@/components/shared/ActionButton";
import { FocusOnChange } from "@/components/shared/FocusOnChange";
import { errorsCopy } from "@/copy/errors";
import { newsCopy } from "@/copy/news";
import { getCopy } from "@/lib/copy";
import { formatDate } from "@/lib/format";
import { ApiError } from "@/lib/httpClient";
import { newsService } from "@/services/news.services";

/** What we tell every customer, at the top of each page of their panel until they have read it. */
export async function OpenNews() {
  const [{ lang, t }, news] = await Promise.all([
    getCopy(newsCopy),
    newsService.open().catch((error: unknown) => {
      // The page itself says what is wrong, for example that nobody is logged in
      if (error instanceof ApiError) return [];
      throw error;
    }),
  ]);
  return (
    <FocusOnChange value={news.map(({ id }) => id).join()} onlyWhenLost>
      <div data-focus tabIndex={-1} className="stack gap-3 outline-none not-empty:mb-5">
        {news.map(({ id, bn, en, createdAt }) => {
          const words = (lang === "en" && en) || bn;
          return (
            <section key={id} aria-label={words.title} className="card row items-start justify-between gap-x-6 gap-y-3 border-2 border-ink">
              <div className="min-w-0 flex-[1_1_320px]">
                <div lang={words === bn ? "bn" : undefined}>
                  <p className="t2 break-words">{words.title}</p>
                  <p className="break-words whitespace-pre-line">{words.text}</p>
                </div>
                <p className="text-sm text-muted">{formatDate(lang, createdAt)}</p>
              </div>
              <ActionButton lang={lang} errors={errorsCopy[lang]} label={t.close} about={words.title} action={closeNewsAction.bind(null, { id })} />
            </section>
          );
        })}
      </div>
    </FocusOnChange>
  );
}
