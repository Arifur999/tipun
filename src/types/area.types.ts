import type { BusinessKind } from "./auth.types";
import type { AccountLevel } from "./kyc.types";

/** The 64 districts of Bangladesh, as the API names them. Their names in both languages are in copy/districts.ts. */
export const DISTRICTS = [
  ...["BAGERHAT", "BANDARBAN", "BARGUNA", "BARISHAL", "BHOLA", "BOGURA", "BRAHMANBARIA", "CHANDPUR"],
  ...["CHAPAINAWABGANJ", "CHATTOGRAM", "CHUADANGA", "COXS_BAZAR", "CUMILLA", "DHAKA", "DINAJPUR", "FARIDPUR"],
  ...["FENI", "GAIBANDHA", "GAZIPUR", "GOPALGANJ", "HABIGANJ", "JAMALPUR", "JASHORE", "JHALOKATHI"],
  ...["JHENAIDAH", "JOYPURHAT", "KHAGRACHHARI", "KHULNA", "KISHOREGANJ", "KURIGRAM", "KUSHTIA", "LAKSHMIPUR"],
  ...["LALMONIRHAT", "MADARIPUR", "MAGURA", "MANIKGANJ", "MEHERPUR", "MOULVIBAZAR", "MUNSHIGANJ", "MYMENSINGH"],
  ...["NAOGAON", "NARAIL", "NARAYANGANJ", "NARSINGDI", "NATORE", "NETROKONA", "NILPHAMARI", "NOAKHALI"],
  ...["PABNA", "PANCHAGARH", "PATUAKHALI", "PIROJPUR", "RAJBARI", "RAJSHAHI", "RANGAMATI", "RANGPUR"],
  ...["SATKHIRA", "SHARIATPUR", "SHERPUR", "SIRAJGANJ", "SUNAMGANJ", "SYLHET", "TANGAIL", "THAKURGAON"],
] as const;
export type District = (typeof DISTRICTS)[number];

export type AreaChannel = "SMS" | "CALL";
/** ASKED waits for our price, PRICED for the customer. OVER is a price nobody said yes to in time. */
export type AreaState = "ASKED" | "PRICED" | "OVER" | "ACCEPTED" | "DONE" | "REFUSED" | "CANCELLED";

/** SMS or calls to people in one area, whose numbers the customer does not have. Amounts are text with both paisa digits. */
export interface AreaOrder {
  id: string;
  channel: AreaChannel;
  district: District;
  /** Upazilas or markets in it, in the customer's words. Null means the whole district. */
  places: string | null;
  text: string | null;
  /** The name of the recording for calls */
  voice: string | null;
  people: number;
  /** Null means as soon as possible */
  startAt: string | null;
  /** Who should get it, in the customer's words */
  note: string | null;
  status: AreaState;
  offer: { people: number; total: string; note: string | null; until: string } | null;
  /** How many people got it in the end, and what it cost */
  result: { people: number; spent: string } | null;
  refusedFor: string | null;
  createdAt: string;
}

export const AREA_TABS = ["asked", "accepted", "priced", "done"] as const;
export type AreaTab = (typeof AREA_TABS)[number];

/** The same for a Super Admin, who asks a supplier for it */
export interface AreaToDo extends AreaOrder {
  business: {
    id: string;
    name: string;
    kind: BusinessKind;
    level: AccountLevel;
    createdAt: string;
    suspendedAt: string | null;
    stoppedAt: string | null;
    heldAt: string | null;
  };
  voiceId: string | null;
  /** What the supplier takes from us */
  cost: string | null;
}
