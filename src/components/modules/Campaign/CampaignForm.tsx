"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent, type MouseEvent } from "react";
import { deleteDraftAction, saveCampaignAction, startCampaignAction, testCampaignAction } from "@/app/[lang]/dashboard/campaigns/_action";
import { ConfirmButton } from "@/components/shared/ConfirmButton";
import type { CampaignsCopy } from "@/copy/campaigns";
import type { ErrorsCopy } from "@/copy/errors";
import { useSubmit } from "@/hooks/useSubmit";
import { ignoreDoubleClick, isSecondClick } from "@/lib/doubleClick";
import { readTimeField, timeFieldOf, type StartTimes } from "@/lib/dhakaTime";
import { failureText } from "@/lib/failureText";
import { formatNumber } from "@/lib/format";
import { localHref, type Lang } from "@/lib/i18n";
import { fillSample, hasLink, measureSms } from "@/lib/smsText";
import type { CallAfter, CampaignDetail, CampaignPrice } from "@/types/campaign.types";
import type { NumberList } from "@/types/contacts.types";
import type { Voice } from "@/types/voice.types";
import type { Wallet } from "@/types/wallet.types";
import { CallPicker } from "./CallPicker";
import { CostCard } from "./CostCard";
import { ListPicker } from "./ListPicker";
import { SenderPicker } from "./SenderPicker";
import { SmsWriter } from "./SmsWriter";
import { StartPicker, type When } from "./StartPicker";

/** A name and link as long as most are, to guess the cost with */
const SAMPLE = { bn: "রহিমা বেগম", en: "Rahima Begum" };

interface CampaignFormProps {
  lang: Lang;
  t: CampaignsCopy;
  errors: ErrorsCopy;
  lists: NumberList[];
  /** The recordings we have approved. Null while calls are not possible at all. */
  voices: Voice[] | null;
  /** A draft to go on with, or an older campaign to copy. Only a draft has an id. */
  first: { id?: string; mayDelete: boolean; listId: string | null; text: string; asBrand: boolean; startAt: string | null; call: CampaignDetail["call"] };
  /** Someone in the team who may not send saves a draft for somebody else */
  maySend: boolean;
  times: StartTimes;
  /** The name their SMS may go out under, or null */
  senderName: string | null;
  prices: Wallet["prices"];
  balance: string;
  /** How a link in an SMS looks */
  sampleLink: string;
}

/**
 * Pick a list, write the SMS, pick a time. The first press on "start" saves a draft and shows the exact cost,
 * the second one starts it for at most that much. Every change in between asks for the cost again.
 */
export function CampaignForm({ lang, t, errors, lists, voices, first, maySend, times, senderName, prices, balance, sampleLink }: CampaignFormProps) {
  const router = useRouter();
  const [draftId, setDraftId] = useState(first.id);
  const [listId, setListId] = useState(first.listId);
  const [text, setText] = useState(first.text);
  // The name may have been turned off since
  const [asBrand, setAsBrand] = useState(first.asBrand && senderName !== null);
  // The time of an old draft may have passed
  const planned = first.startAt ? timeFieldOf(first.startAt) : "";
  const [when, setWhen] = useState<When>(planned > times.from ? "other" : "now");
  const [other, setOther] = useState(planned);
  const [callAfter, setCallAfter] = useState<CallAfter | null>(voices?.length ? (first.call?.after ?? null) : null);
  // The recording of an old draft may have been deleted
  const [voiceId, setVoiceId] = useState(voices?.find((voice) => voice.id === first.call?.voiceId)?.id ?? null);
  const [price, setPrice] = useState<CampaignPrice | null>(null);
  const [checked, setChecked] = useState(false);
  const [tested, setTested] = useState(false);
  const { pending, failure, submit } = useSubmit();

  /** Whatever changes, the cost and the test belong to what was there before. Nothing changes while a draft is on its way, or the cost that comes back would be for an older text. */
  const changing =
    <T,>(set: (value: T) => void) =>
    (value: T) => {
      if (pending) return;
      set(value);
      setPrice(null);
      setTested(false);
    };

  const size = measureSms(fillSample(text.trim(), SAMPLE[lang], sampleLink));
  const people = lists.find((list) => list.id === listId)?.people ?? 0;
  const callTotal = callAfter ? people * Number(prices.CALL_MINUTE.now) : 0;
  const smsPrice = Number(prices[asBrand ? "BRAND_SMS" : "SMS"].now);
  const estimate = {
    people,
    parts: size.parts,
    total: (people * size.parts * smsPrice + callTotal).toFixed(2),
    callTotal: callTotal.toFixed(2),
  };

  const timeIsFine = when !== "other" || (other >= times.from && other <= times.to);
  const startAt = when === "now" ? null : when === "other" ? readTimeField(other) : when;
  /** The price brings the newest balance along, which may have changed since the page was opened */
  const money = price?.balance ?? balance;
  const isEnough = !price || Number(price.total) <= Number(money);

  /** Saves the draft, or marks what is still missing. */
  const save = async () => {
    const call = callAfter && { voiceId: voiceId ?? "", after: callAfter };
    const saved = await saveCampaignAction({ id: draftId, listId: listId ?? "", text, asBrand, startAt, call });
    if (saved.success) setDraftId(saved.data.id);
    return saved;
  };
  const isReady = () => {
    setChecked(true);
    const wrongField = !text.trim() ? "smsText" : !timeIsFine ? "startAt" : null;
    if (listId && !wrongField && (voiceId || !callAfter)) return true;
    if (listId && wrongField) document.getElementsByName(wrongField)[0]?.focus();
    return false;
  };

  const start = async (agreed: CampaignPrice) => {
    const started = await startCampaignAction({ id: agreed.id, maxCost: agreed.total, fee: agreed.fee, savedAt: agreed.savedAt });
    if (!started.success && (started.code === "PRICE_CHANGED" || started.code === "START_PASSED")) setPrice(null);
    return started;
  };
  const onStart = (event: FormEvent) => {
    event.preventDefault();
    if (!isReady() || pending) return;
    if (!price || !maySend) return submit(save, setPrice);
    submit(
      () => start(price),
      () => {
        router.push(localHref(lang, `/dashboard/campaigns/${price.id}`));
        // Next.js may show this form again later. By then it is a new campaign.
        setDraftId(undefined);
        setPrice(null);
        setText("");
        setChecked(false);
      },
    );
  };

  const onTest = (event: MouseEvent) => {
    if (pending || isSecondClick(event) || !isReady()) return;
    setTested(false);
    submit(
      async () => {
        const saved = await save();
        return saved.success ? testCampaignAction({ id: saved.data.id }) : saved;
      },
      () => {
        setTested(true);
        // The test took money from the balance, so a cost that is already on the screen counts with an old one
        setPrice(null);
        router.refresh();
      },
    );
  };

  const canStart = price && isEnough && price.people > 0;
  const said = tested ? t.form.tested : price && !maySend ? t.form.draftSaved : canStart ? t.form.again : "";

  return (
    <form method="post" onSubmit={onStart} noValidate className="row items-start gap-5">
      <div className="stack min-w-0 flex-[7_1_420px] gap-5">
        <ListPicker
          lang={lang}
          t={t.form}
          lists={lists}
          picked={listId}
          onPick={changing(setListId)}
          problem={checked && !listId && lists.length > 0 && t.form.pickList}
        />
        <SmsWriter lang={lang} t={t.form} text={text} size={size} onText={changing(setText)} problem={checked && !text.trim() && t.form.writeText}>
          {senderName && (
            <SenderPicker
              lang={lang}
              t={t.form}
              name={senderName}
              smsPrice={prices.SMS.now}
              brandPrice={prices.BRAND_SMS.now}
              asBrand={asBrand}
              onPick={changing(setAsBrand)}
            />
          )}
        </SmsWriter>
        <StartPicker
          t={t.form}
          times={times}
          when={when}
          onWhen={changing(setWhen)}
          other={other}
          onOther={changing(setOther)}
          problem={checked && !timeIsFine && t.form.pickLater}
        />
        {voices && (
          <CallPicker
            lang={lang}
            t={t.form}
            voices={voices}
            after={callAfter}
            onAfter={changing(setCallAfter)}
            picked={voiceId}
            onPick={changing(setVoiceId)}
            hasLink={hasLink(text)}
            problem={checked && !voiceId && t.form.pickVoice}
            hadCalls={first.call !== null}
          />
        )}
      </div>
      <CostCard lang={lang} t={t.form} price={price} estimate={estimate} balance={money}>
        {price?.people === 0 && <p role="alert">{t.form.nobody}</p>}
        {failure && (
          <p role="alert" className="font-medium">
            {failureText(lang, errors, failure)}
          </p>
        )}
        {(!maySend || (isEnough && price?.people !== 0)) && (
          <button type="submit" className="btn btn-big btn-white" aria-disabled={pending} onClick={ignoreDoubleClick}>
            {!maySend ? t.form.saveDraft : price ? t.form.sure.replace("{count}", formatNumber(lang, price.people)) : t.form.go}
          </button>
        )}
        {maySend && (
          <button type="button" className="btn btn-line" aria-disabled={pending} onClick={onTest}>
            {t.form.test}
          </button>
        )}
        <p role="status" className="text-on-ink empty:sr-only">
          {said}
        </p>
        {first.id && first.mayDelete && (
          <ConfirmButton
            lang={lang}
            errors={errors}
            label={t.form.remove}
            sure={t.form.removeSure}
            no={t.no}
            action={deleteDraftAction.bind(null, { id: first.id })}
            goTo={localHref(lang, "/dashboard/campaigns")}
          />
        )}
      </CostCard>
    </form>
  );
}
