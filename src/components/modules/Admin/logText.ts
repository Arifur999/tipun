import { adminCopy } from "@/copy/admin";
import { kycCopy } from "@/copy/kyc";
import { securityCopy } from "@/copy/security";
import type { Lang } from "@/lib/i18n";
import type { LogEntry } from "@/types/admin.types";

/** The API writes a note with short names of its own. This puts those into words and leaves what a person typed as it is. */
function noteText(lang: Lang, action: string, note: string) {
  const { kyc, rules, prices } = adminCopy[lang];
  const papers = Object.fromEntries(Object.entries(kycCopy[lang].files).map(([kind, { name }]) => [kind, name]));
  if (action.startsWith("kyc.")) return note.replace(/^[A-Z_]+/, (code) => ({ ...kyc.steps, ...papers })[code] ?? code);
  if (action === "rules.changed") return note.replace(/[A-Z_]{3,}/g, (code) => (rules.names as Record<string, string>)[code] ?? code);
  if (action === "price.changed") return note.replace(/[A-Z_]{3,}/g, (code) => (prices.services as Record<string, string>)[code] ?? code);
  return note;
}

/** One line of the log in words: what was done and the details. */
export function logText(lang: Lang, { action, note }: Pick<LogEntry, "action" | "note">) {
  const { log } = adminCopy[lang];
  const names: Record<string, string> = { ...securityCopy[lang].activity.actions, ...log.actions };
  const what = Object.hasOwn(names, action) ? names[action] : log.other;
  return note ? `${what}: ${noteText(lang, action, note)}` : what;
}
