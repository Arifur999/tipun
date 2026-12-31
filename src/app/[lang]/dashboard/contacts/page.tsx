import type { Metadata } from "next";
import { ListTable } from "@/components/modules/Contacts/ListTable";
import { StoppedCard } from "@/components/modules/Contacts/StoppedCard";
import { UploadList } from "@/components/modules/Contacts/UploadList";
import { readPage } from "@/components/shared/Pager";
import { contactsCopy } from "@/copy/contacts";
import { errorsCopy } from "@/copy/errors";
import { getCopy } from "@/lib/copy";
import { requireMe } from "@/lib/session";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(contactsCopy);
  return { title: t.title };
}

export default async function ContactsPage({ searchParams }: PageProps<"/[lang]/dashboard/contacts">) {
  await requireMe();
  const [{ lang, t }, { page }] = await Promise.all([getCopy(contactsCopy), searchParams]);
  return (
    <div className="stack gap-5">
      <div>
        <h1 className="t1">{t.title}</h1>
        <p className="text-muted">{t.text}</p>
      </div>
      <div className="row items-stretch gap-5">
        <UploadList lang={lang} t={t} errors={errorsCopy[lang]} />
        <StoppedCard />
      </div>
      <ListTable page={readPage(page)} />
    </div>
  );
}
