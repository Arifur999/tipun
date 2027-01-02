import type { Metadata } from "next";
import { KycNotice } from "@/components/modules/Kyc/KycNotice";
import { WarningNotice } from "@/components/modules/Security/WarningNotice";
import { NewVoice } from "@/components/modules/Voice/NewVoice";
import { AskOwner } from "@/components/modules/Team/AskOwner";
import { VoiceList } from "@/components/modules/Voice/VoiceList";
import { errorsCopy } from "@/copy/errors";
import { voicesCopy } from "@/copy/voices";
import { getCopy } from "@/lib/copy";
import { requireMe } from "@/lib/session";
import { voiceService } from "@/services/voice.services";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(voicesCopy);
  return { title: t.title };
}

/** What people hear in a call. We listen to every recording before it is used. */
export default async function VoicesPage() {
  const me = await requireMe();
  const [{ lang, t }, { callsAreOn, voices }] = await Promise.all([getCopy(voicesCopy), voiceService.all()]);
  const isChecked = me.business?.level !== "STARTER";
  const maySend = me.business?.maySend ?? false;
  return (
    <div className="stack gap-5">
      <div>
        <h1 className="t1">{t.title}</h1>
        <p className="text-muted">{t.text}</p>
      </div>
      <KycNotice me={me} />
      <WarningNotice me={me} />
      {!maySend && <AskOwner about="send" />}
      {callsAreOn ? (
        <div className="row items-stretch gap-5">
          {isChecked && maySend && <NewVoice lang={lang} t={t} errors={errorsCopy[lang]} />}
          <aside className="card stack min-w-0 flex-[5_1_300px] gap-3 bg-mist md:p-7">
            <h2 className="t2">{t.say}</h2>
            <p className="text-lg">{t.script.replace("{business}", () => me.business?.name ?? me.name)}</p>
            <p className="mt-auto pt-2 text-muted">{t.keys}</p>
            <p className="font-medium">{t.rule}</p>
          </aside>
        </div>
      ) : (
        <p className="card">{t.off}</p>
      )}
      <VoiceList voices={voices} canDelete={maySend} />
    </div>
  );
}
