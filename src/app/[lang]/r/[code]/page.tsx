import type { Metadata } from "next";
import { ReplyForm } from "@/components/modules/Reply/ReplyForm";
import { LangSwitch } from "@/components/shared/LangSwitch";
import { errorsCopy } from "@/copy/errors";
import { replyCopy } from "@/copy/reply";
import { getCopy } from "@/lib/copy";
import { ApiError } from "@/lib/httpClient";
import { replyService } from "@/services/reply.services";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(replyCopy);
  return { title: t.pageTitle, robots: { index: false } };
}

/** Too old or never there: for the person who opened it that is the same. */
const isGone = (error: unknown) => {
  if (error instanceof ApiError && (error.code === "LINK_EXPIRED" || error.code === "NOT_FOUND")) return null;
  throw error;
};

/** The page behind the link in an SMS. Looking at it answers nothing, only the buttons do. */
export default async function LinkPage({ params }: PageProps<"/[lang]/r/[code]">) {
  const [{ lang, t }, { code }] = await Promise.all([getCopy(replyCopy), params]);
  const page = await replyService.get(code).catch(isGone);
  return (
    <main id="main" className="stack mx-auto max-w-[560px] gap-5 px-4 py-8 sm:py-16">
      <div className="card stack gap-5 md:p-7">
        {page ? (
          <>
            <h1 className="t2 break-words">{t.from.replace("{business}", () => page.business)}</h1>
            <p className="well text-lg break-words whitespace-pre-wrap">{page.text}</p>
            <ReplyForm lang={lang} t={t} errors={errorsCopy[lang]} code={code} page={page} />
          </>
        ) : (
          <>
            <h1 className="t1">{t.expiredTitle}</h1>
            <p>{t.expiredText}</p>
          </>
        )}
      </div>
      <p className="text-center text-muted">{t.safe}</p>
      <div className="row justify-between gap-3">
        <span className="text-muted">{t.by}</span>
        <LangSwitch lang={lang} label={t.language} />
      </div>
    </main>
  );
}
