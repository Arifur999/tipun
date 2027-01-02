import type { QrCode } from "@/lib/qrCode";

/** One login, on one browser */
interface Device {
  id: string;
  userAgent: string | null;
  ip: string | null;
  since: string;
  /** The one that is looking at the page */
  isThis: boolean;
}

export interface Account {
  passwordChangedAt: string;
  /** The authenticator app. `backupCodes` is how many codes for a lost phone are left. */
  app: { on: boolean; backupCodes: number };
  /** The Google account that opens this one in place of the password */
  googleEmail: string | null;
  devices: Device[];
  /** Other browsers that log in without a code, also ones that are logged out now */
  remembered: number;
}

/** Seen once, while the app is being set up */
export interface AppSetup {
  /** Opens the app when this page is on the same phone */
  url: string;
  qr: QrCode;
  /** What the square code says, to type in by hand */
  secret: string;
  backupCodes: string[];
}

export interface Safety {
  /** Since when nothing goes out. Null when everything runs. */
  stoppedAt: string | null;
  /** We stopped the sending of every customer, so theirs waits as well */
  stoppedByUs: boolean;
  dailyLimit: string | null;
  spentToday: string;
}

/** What the customer hears after trying to send something that is not allowed. It never says that we look at the account. */
export interface Warning {
  /** Nothing goes out any more */
  held: boolean;
  warning: { kind: "CAMPAIGN" | "API" | "VOICE" | "AREA"; text: string; at: string; reason: string | null } | null;
}

export interface Activity {
  id: string;
  action: string;
  /** UNKNOWN is someone who tried to get in. TIPUN is one of us. TEAM is someone else who works in this account. */
  by: "YOU" | "TEAM" | "TIPUN" | "UNKNOWN";
  /** Who of the team */
  name: string | null;
  ip: string | null;
  userAgent: string | null;
  at: string;
}
