import type { CSSProperties } from "react";
import { Icon } from "@/components/shared/Icon";
import type { homeCopy } from "@/copy/home";

/** Bar heights of the voice wave, in percent. */
const WAVE = [38, 62, 30, 84, 56, 100, 44, 72, 28, 90, 60, 34, 78, 48, 96, 40, 66, 26, 58, 36];

/** The SMS, the wait and the call that lie over the banner photo. */
export function MessageStory({ t }: { t: (typeof homeCopy)["bn"]["hero"] }) {
  return (
    <>
      <div className="story">
        <div className="story-card story-sms">
          <div className="story-top">
            <Icon name="mail" />
            SMS<time>{t.smsTime}</time>
          </div>
          {t.smsText}
        </div>
        <div className="story-wait">
          <span>{t.wait}</span>
        </div>
        <div className="story-card story-call">
          <div className="story-top">
            <Icon name="phone" />
            {t.callTitle}
            <time>{t.callTime}</time>
          </div>
          <div className="wave" aria-hidden="true">
            {WAVE.map((height, i) => (
              <i key={i} style={{ "--bar": height } as CSSProperties} />
            ))}
          </div>
          {t.callText} <span className="whitespace-nowrap">{t.callTextEnd}</span>
        </div>
      </div>
      <div className="story-done">
        <b>{t.doneKey}</b>
        {t.doneText}
      </div>
    </>
  );
}
