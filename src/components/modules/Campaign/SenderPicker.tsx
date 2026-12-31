import type { CampaignsCopy } from "@/copy/campaigns";
import { formatMoney } from "@/lib/format";
import type { Lang } from "@/lib/i18n";

interface SenderPickerProps {
  lang: Lang;
  t: CampaignsCopy["form"];
  /** The name we turned on for this customer */
  name: string;
  smsPrice: string;
  brandPrice: string;
  asBrand: boolean;
  onPick: (asBrand: boolean) => void;
}

/** What phones show above the SMS: our number, or the name of the business for a little more. */
export function SenderPicker({ lang, t, name, smsPrice, brandPrice, asBrand, onPick }: SenderPickerProps) {
  const choices = [
    { isBrand: false, label: t.fromNumber, price: smsPrice },
    { isBrand: true, label: name, price: brandPrice },
  ];
  return (
    <div>
      <h3 className="mb-2 font-semibold" id="sms-from">
        {t.from}
      </h3>
      <div role="group" aria-labelledby="sms-from" className="grid grid-cols-[repeat(auto-fill,minmax(min(180px,100%),1fr))] gap-3">
        {choices.map(({ isBrand, label, price }) => (
          <button key={label} type="button" className="pick min-w-0" aria-pressed={isBrand === asBrand} onClick={() => onPick(isBrand)}>
            <strong className="max-w-full break-words">{label}</strong>
            <span className="text-muted">{t.perSms.replace("{price}", formatMoney(lang, price))}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
