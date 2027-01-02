"use client";

import { SettingRow } from "@/components/shared/SettingRow";
import type { ContactsCopy } from "@/copy/contacts";
import type { ErrorsCopy } from "@/copy/errors";
import type { Lang } from "@/lib/i18n";
import type { NumberList } from "@/types/contacts.types";
import { AddFound } from "./AddFound";
import { PickFile } from "./PickFile";
import { RenameForm } from "./RenameForm";

interface ListChangesProps {
  lang: Lang;
  t: ContactsCopy;
  errors: ErrorsCopy;
  list: NumberList;
}

/** More people from a file, and another name for the list. */
export function ListChanges({ list: { id, name }, ...words }: ListChangesProps) {
  const { t } = words;
  return (
    <section className="card">
      <ul>
        <SettingRow title={t.addFile} text={t.addFileText} change={t.choose} close={t.cancel}>
          {(done) => (
            <div className="stack gap-3">
              <PickFile lang={words.lang} t={t}>
                {(file, found, again) => <AddFound {...words} listId={id} file={file} found={found} onAdded={done} onCancel={again} />}
              </PickFile>
            </div>
          )}
        </SettingRow>
        <SettingRow title={t.listName} text={name} change={t.changeName} close={t.cancel}>
          {(done) => <RenameForm {...words} listId={id} name={name} onDone={() => done(t.nameSaved)} />}
        </SettingRow>
      </ul>
    </section>
  );
}
