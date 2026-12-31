import Link from "next/link";
import { overviewCopy } from "@/copy/overview";
import { getCopy } from "@/lib/copy";
import { localHref } from "@/lib/i18n";
import type { Todo } from "./todos";

export async function TodoCard({ todos }: { todos: Todo[] }) {
  const { lang, t } = await getCopy(overviewCopy);
  return (
    <section className="card min-w-0 flex-[7_1_380px] md:p-7">
      <h2 className="t2 mb-3">{t.todo.title}</h2>
      {todos.length === 0 && <p className="text-muted">{t.todo.nothing}</p>}
      <ul>
        {todos.map(({ title, text, href, go }) => (
          <li key={href} className="row justify-between gap-x-6 gap-y-3 border-t border-line py-4 last:pb-0">
            <div className="min-w-0 flex-[1_1_220px]">
              <h3 className="font-semibold">{title}</h3>
              <p className="break-words text-muted">{text}</p>
            </div>
            <Link href={localHref(lang, href)} className="btn btn-black" aria-label={`${go}: ${title}`} prefetch={false}>
              {go}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
