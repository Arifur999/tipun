import Form from "next/form";
import { sentCells } from "@/components/modules/Sent/sentCells";
import { DataTable } from "@/components/shared/DataTable";
import { Field } from "@/components/shared/Field";
import { Pager } from "@/components/shared/Pager";
import { sentCopy } from "@/copy/sent";
import { getCopy } from "@/lib/copy";
import { localHref } from "@/lib/i18n";
import { sentService } from "@/services/sent.services";
import { phoneSchema } from "@/zod/phone";
import { CustomerLink } from "./CustomerLink";

const PATH = "/admin/numbers";

/** Who wrote to one number and what. The API is asked only for a whole number, and writes it in the log. */
export async function NumberLookup({ find, page }: { find: string; page: number }) {
  const { lang, t } = await getCopy(sentCopy);
  const isPhone = phoneSchema.safeParse(find).success;
  const found = isPhone ? await sentService.toNumber(find, page) : null;
  return (
    <section className="card stack min-w-0 gap-4">
      <Form key={find} action={localHref(lang, PATH)} className="row items-start gap-3" role="search">
        <div className="min-w-0 flex-[0_1_360px]">
          <Field
            label={t.find}
            name="find"
            type="search"
            inputMode="tel"
            autoComplete="off"
            maxLength={30}
            defaultValue={find}
            hint={t.findHint}
            problem={find !== "" && !isPhone && t.notPhone.replace("{find}", () => find)}
          />
        </div>
        <button type="submit" className="btn btn-black md:mt-8">
          {t.search}
        </button>
      </Form>
      {found?.total === 0 && (
        <p role="status" className="p-2 text-muted">
          {t.number.none}
        </p>
      )}
      {found && found.total > 0 && (
        <DataTable
          label={t.number.title}
          columns={[{ name: t.number.customer }, { name: t.what }, { name: t.from }, { name: t.when }, { name: t.result }]}
          rows={found.items.map((message) => {
            const { what, when, result } = sentCells(lang, message);
            return {
              id: message.id,
              cells: [<CustomerLink key="customer" lang={lang} customer={message.business} />, what, message.from ?? t.dash, when, result],
            };
          })}
        />
      )}
      {found && <Pager path={PATH} page={found.page} totalPage={found.totalPage} query={{ find }} />}
    </section>
  );
}
