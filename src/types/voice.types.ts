import type { BusinessKind } from "./auth.types";

export type VoiceStatus = "WAITING" | "APPROVED" | "REFUSED";

/** A recording that can be played in a call, once one of us has listened to it. */
export interface Voice {
  id: string;
  name: string;
  status: VoiceStatus;
  /** Why we did not take it */
  refusedFor: string | null;
  seconds: number;
  createdAt: string;
}

export interface Voices {
  /** Without a call supplier nothing about calls works yet */
  callsAreOn: boolean;
  voices: Voice[];
}

/** A recording a Super Admin still has to listen to */
export interface VoiceToHear {
  id: string;
  name: string;
  seconds: number;
  createdAt: string;
  business: { id: string; name: string; kind: BusinessKind; createdAt: string };
}
