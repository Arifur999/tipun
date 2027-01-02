import { finishGoogleAction, unfinishedGoogleAction } from "@/app/[lang]/(auth)/_action";
import type { ActionResult } from "@/types/api.types";
import type { GoogleStep } from "@/types/auth.types";

export interface GoogleBack {
  /** They left from the security page, so that is where they go back to */
  fromSecurity: boolean;
  result: ActionResult<GoogleStep>;
}

let asked: { address: string; answer: Promise<GoogleBack | null> } | null = null;

async function ask(address: string): Promise<GoogleBack | null> {
  const said = new URLSearchParams(address);
  const [code, state] = [said.get("code"), said.get("state")];
  if (!code && !said.has("error")) {
    const result = await unfinishedGoogleAction().catch(() => null);
    asked = null;
    return result?.success ? { fromSecurity: false, result } : null;
  }
  const answer = async (): Promise<GoogleBack["result"]> => {
    // They pressed "Cancel" there, or Google had a problem
    if (said.has("error")) return { success: false, code: "GOOGLE_FAILED" };
    if (!code || !state) return { success: false, code: "STEP_EXPIRED" };
    return finishGoogleAction({ code, state }).catch(() => ({ success: false, code: "OFFLINE" }));
  };
  const result = await answer();
  // The code is used up, and nobody needs it in the history. Only when they are still here.
  if (window.location.search === address) window.history.replaceState(null, "", window.location.pathname);
  asked = null;
  return { fromSecurity: state?.startsWith("connect.") ?? false, result };
}

/**
 * Who came back from Google. Its code works only once, so a page that starts twice gets the same answer.
 * Without a code the page was loaded again or opened in the other language: then an unfinished sign up goes on. Null when there is none.
 */
export function finishGoogle() {
  const address = window.location.search;
  if (asked?.address !== address) asked = { address, answer: ask(address) };
  return asked.answer;
}
