import type { Metadata } from "next";
import { connection } from "next/server";
import { CampaignForm } from "@/components/modules/Campaign/CampaignForm";
import { KycNotice } from "@/components/modules/Kyc/KycNotice";
import { MonthFeeNotice } from "@/components/modules/Wallet/MonthFeeNotice";
import { WarningNotice } from "@/components/modules/Security/WarningNotice";
import { campaignsCopy } from "@/copy/campaigns";
import { errorsCopy } from "@/copy/errors";
import { getCopy } from "@/lib/copy";
import { startTimes } from "@/lib/dhakaTime";
import { ApiError } from "@/lib/httpClient";
import { requireMe } from "@/lib/session";
import { SITE_URL } from "@/lib/site";
import { campaignService } from "@/services/campaign.services";
import { contactsService } from "@/services/contacts.services";
import { voiceService } from "@/services/voice.services";
import { walletService } from "@/services/wallet.services";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(campaignsCopy);
  return { title: t.form.title };
}

const readId = (value: string | string[] | undefined) => (typeof value === "string" && value ? value : null);

/** Null when it was deleted, or the address was made up. */
const orNull = <T,>(answer: Promise<T>) =>
  answer.catch((error: unknown) => {
    if (error instanceof ApiError && error.code === "NOT_FOUND") return null;
    throw error;
  });

/** ?list= picks a list, ?from= goes on with a draft or copies an older campaign. */
export default async function NewCampaignPage({ searchParams }: PageProps<"/[lang]/dashboard/campaigns/new">) {
  const me = await requireMe();
  await connection();
  const [{ lang, t }, query] = await Promise.all([getCopy(campaignsCopy), searchParams]);
  const from = readId(query.from);
  const [wallet, newest, { callsAreOn, voices }, older] = await Promise.all([
    walletService.get(),
    contactsService.lists(1),
    voiceService.all(),
    from ? orNull(campaignService.get(from)) : null,
  ]);

  const wanted = older?.listId ?? readId(query.list);
  // Someone with many lists may want one that is not among the newest
  const extra = wanted && !newest.items.some((list) => list.id === wanted) ? await orNull(contactsService.list(wanted)) : null;
  const lists = extra ? [extra, ...newest.items] : newest.items;
  const isDraft = older?.state === "DRAFT";
  const first = {
    id: isDraft ? older.id : undefined,
    mayDelete: isDraft && older.mayDelete,
    listId: lists.find((list) => list.id === wanted)?.id ?? null,
    text: older?.text ?? "",
    asBrand: Boolean(older?.sender),
    startAt: isDraft ? older.startAt : null,
    call: older?.call ?? null,
  };
  return (
    <div className="stack gap-5">
      <div>
        <h1 className="t1">{isDraft ? t.form.editTitle : t.form.title}</h1>
        <p className="text-muted">{t.form.text}</p>
      </div>
      <KycNotice me={me} />
      <WarningNotice me={me} />
      <MonthFeeNotice />
      <CampaignForm
        key={from ?? wanted}
        lang={lang}
        t={t}
        errors={errorsCopy[lang]}
        lists={lists}
        voices={callsAreOn ? voices.filter(({ status }) => status === "APPROVED") : null}
        first={first}
        maySend={me.business?.maySend ?? false}
        times={startTimes()}
        senderName={me.business?.senderName ?? null}
        prices={wallet.prices}
        balance={wallet.balance}
        sampleLink={`${SITE_URL}/r/xxxxxxxxxx`}
      />
    </div>
  );
}
