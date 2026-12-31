import type { AccountLevel } from "./kyc.types";

export type BusinessKind = "OWN_BUSINESS" | "SOFTWARE_COMPANY";

export interface LoginStep {
  /** "code": a code is on its way to the phone. "done": this device is remembered, no code needed. */
  step: "code" | "done";
  /** Which phone the code went to, for example 017•••••678 */
  phone?: string;
}

/** The logged-in person */
export interface Me {
  id: string;
  name: string;
  email: string;
  /** Until this is true the email does not work for login or password links */
  emailVerified: boolean;
  phone: string;
  role: "CUSTOMER" | "SUPER_ADMIN";
  language: "bn" | "en";
  business: { id: string; name: string; kind: BusinessKind; level: AccountLevel; role: "OWNER" | "STAFF" } | null;
}
