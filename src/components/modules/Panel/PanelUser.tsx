import { errorsCopy } from "@/copy/errors";
import { panelCopy } from "@/copy/panel";
import { getCopy } from "@/lib/copy";
import { requireMe } from "@/lib/session";
import { LogoutButton } from "./LogoutButton";

/** Who is logged in, with the way out. */
export async function PanelUser() {
  const { lang, t } = await getCopy(panelCopy);
  const me = await requireMe();
  // A Bangla letter with its sign, such as নু, is more than one character
  const [first] = new Intl.Segmenter(lang).segment(me.name);
  return (
    <>
      <span aria-hidden="true" className="panel-face">
        {first?.segment}
      </span>
      <span className="min-w-0 flex-1 leading-snug">
        <strong className="block truncate text-[15px]">{me.name}</strong>
        <LogoutButton lang={lang} label={t.logout} errors={errorsCopy[lang]} />
      </span>
    </>
  );
}
