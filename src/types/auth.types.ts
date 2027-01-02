import type { AccountLevel } from "./kyc.types";

export type BusinessKind = "OWN_BUSINESS" | "SOFTWARE_COMPANY";

export interface LoginStep {
  /** "code": a code is on its way by SMS. "app": the authenticator app has it. "done": this device is remembered, no code needed. */
  step: "code" | "app" | "done";
  /** Which phone the code went to, for example 017•••••678 */
  phone?: string;
  /** This person needs a code every time, so there is nothing to remember */
  everyTime?: boolean;
}

/** After Google a login goes on as after the password. "new": no account yet, so the sign up form is next. "connected": it opens this account from now on. */
export type GoogleStep = LoginStep | { step: "new"; email: string } | { step: "connected" };

/** The logged-in person */
export interface Me {
  id: string;
  name: string;
  email: string;
  /** Until this is true the email does not work for login or password links */
  emailVerified: boolean;
  /** Takes the place of a confirmed email as soon as the link in the mail is opened */
  newEmail: string | null;
  phone: string;
  /** Logs in with an authenticator app instead of a code by SMS */
  appOn: boolean;
  role: "CUSTOMER" | "SUPER_ADMIN";
  language: "bn" | "en";
  business: {
    id: string;
    name: string;
    kind: BusinessKind;
    level: AccountLevel;
    role: "OWNER" | "STAFF";
    /** Start campaigns, order by area and so on. Always true for the owner. */
    maySend: boolean;
    /** The name their SMS may go out under, once we have turned it on */
    senderName: string | null;
  } | null;
}
