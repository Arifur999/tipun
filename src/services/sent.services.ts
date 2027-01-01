import { httpClient } from "@/lib/httpClient";
import type { Found, Sent, SentTab } from "@/types/sent.types";

export interface SentQuery {
  tab: SentTab;
  /** A whole mobile number, or nothing for everyone */
  find: string;
  /** 2027-01-31, or nothing for every day */
  day: string;
  page: number;
}

export const sentService = {
  mine: (query: SentQuery) => httpClient.getPage<Sent>("/sent", { ...query }),
  /** For a Super Admin. Every number that is looked up is written in the log. */
  toNumber: (find: string, page: number) => httpClient.getPage<Found>("/admin/sent", { find, page }),
};
