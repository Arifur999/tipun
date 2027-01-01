import Form from "next/form";
import Link from "next/link";
import { DataTable } from "@/components/shared/DataTable";
import { Field } from "@/components/shared/Field";
import { Pager } from "@/components/shared/Pager";
import { Tabs } from "@/components/shared/Tabs";
import { sentCopy } from "@/copy/sent";
import { getCopy } from "@/lib/copy";
import { localHref } from "@/lib/i18n";
import { phoneSchema } from "@/zod/phone";
import { sentService, type SentQuery } from "@/services/sent.services";
import { SENT_TABS } from "@/types/sent.types";
import { sentCells } from "./sentCells";

const PATH = "/dashboard/messages";

/** Every SMS, code and call of this customer, the newest first, with a search by number and by day. */
export async function SentTable(query: SentQuery) {
  const { tab, find, day } = query;
  const isPhone = !find || phoneSchema.safeParse(find).success;
  const [{ lang, t }, sent] = await Promise.all([getCopy(sentCopy), sentService.mine(query)]);
  const isAll = tab === SENT_TABS[0];
  const search = { ...(find && { find }), ...(day && { day }) };
  const isSearch = Boolean(find || day);
  const nothing = isSearch || !isAll ? t.noneFound : t.none;
  return (
    <section className="card stack min-w-0 gap-4">
      <Form key={`${find} ${day}`} action={localHref(lang, PATH)} className="row items-start gap-3" role="search">
        <div className="min-w-0 flex-[1_1_220px] md:max-w-[320px]">
          <Field
            label={t.find}
            name="find"
            type="search"
            inputMode="tel"
            autoComplete="off"
            maxLength={30}
            defaultValue={find}
            hint={t.findHint}
            problem={!isPhone && t.notPhone.replace("{find}", () => find)}
          />
        </div>
        <div className="min-w-0 flex-[0_1_200px]">
          <Field label={t.day} name="day" type="date" defaultValue={day} />
        </div>
        {!isAll && <input type="hidden" name="tab" value={tab} />}
        <span className="row gap-3 md:pt-8">
          <button type="submit" className="btn btn-black">
            {t.search}
          </button>
          {isSearch && (
            <Link href={localHref(lang, PATH)} className="btn btn-white" prefetch={false}>
              {t.clear}
            </Link>
          )}
        </span>
      </Form>
      <Tabs label={t.tabsLabel} path={PATH} tabs={SENT_TABS} names={t.tabs} open={tab} query={search} />
      {sent.total === 0 ? (
        <p role="status" className="p-2 text-muted">
          {nothing}
        </p>
      ) : (
        <DataTable
          label={t.title}
          columns={[{ name: t.phone }, { name: t.what }, { name: t.from }, { name: t.when }, { name: t.result }, { name: t.cost, end: true }]}
          rows={sent.items.map((message) => {
            const { what, when, result, cost } = sentCells(lang, message);
            return {
              id: message.id,
              cells: [
                <span key="phone">
                  {message.phone}
                  {message.name && <span className="block font-normal break-words text-muted">{message.name}</span>}
                </span>,
                what,
                message.from ?? t.dash,
                when,
                result,
                cost,
              ],
            };
          })}
        />
      )}
      <Pager path={PATH} page={sent.page} totalPage={sent.totalPage} query={{ ...search, ...(!isAll && { tab }) }} />
    </section>
  );
}
