import { adminCopy } from "@/copy/admin";
import { securityCopy } from "@/copy/security";
import type { Lang } from "@/lib/i18n";
import type { LogEntry } from "@/types/admin.types";
import { paperNames } from "./paperNames";

/** Puts the short names in a note, such as CALL_MINUTE, into words. */
const inWords = (note: string, names: Record<string, string>) => note.replace(/[A-Z_]{3,}/g, (code) => names[code] ?? code);

/** The API writes notes in a short form of its own. This puts them into words and leaves what a person typed as it is. */
function noteText(lang: Lang, action: string, note: string) {
  const { kyc, rules, prices, log } = adminCopy[lang];
  const words = log.notes;
  if (action.startsWith("kyc.")) {
    const names: Record<string, string> = { ...kyc.steps, ...paperNames(lang) };
    return note.replace(/^[A-Z_]+/, (code) => names[code] ?? code);
  }
  if (action === "rules.changed") return note === "off: -" ? words.allOn : words.off.replace("{names}", inWords(note.replace("off: ", ""), rules.names));
  if (action === "price.changed") return inWords(note, prices.services).replace(/\((?=\d)/g, `(${words.buy} `);
  if (action === "price.agreed") {
    const [from = "", to = ""] = note.replace("SMS ", "").split(" > ");
    const priceOf = (price: string) => (price === "-" ? words.usual : `৳${price}`);
    return words.price.replace("{from}", priceOf(from)).replace("{to}", priceOf(to));
  }
  return note;
}

/** One line of the log in words: what was done and the details. */
export function logText(lang: Lang, { action, note }: Pick<LogEntry, "action" | "note">) {
  const { log } = adminCopy[lang];
  const names: Record<string, string> = { ...securityCopy[lang].activity.actions, ...log.actions };
  const what = Object.hasOwn(names, action) ? names[action] : log.other;
  return note ? `${what}: ${noteText(lang, action, note)}` : what;
}
