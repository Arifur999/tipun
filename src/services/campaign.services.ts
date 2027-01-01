import { httpClient } from "@/lib/httpClient";
import type { Campaign, CampaignDetail, CampaignPrice, CampaignSms, CampaignTab, ResultTab } from "@/types/campaign.types";
import type { CampaignDraft, MoveInput, StartInput } from "@/zod/campaign.validation";
import type { IdInput } from "@/zod/id";

const pathOf = (id: string) => `/campaigns/${encodeURIComponent(id)}`;

export const campaignService = {
  all: (tab: CampaignTab, page: number) => httpClient.getPage<Campaign>("/campaigns", { tab, page }),
  get: (id: string) => httpClient.get<CampaignDetail>(pathOf(id)),
  people: (id: string, tab: ResultTab, page: number) => httpClient.getPage<CampaignSms>(`${pathOf(id)}/people`, { tab, page }),
  everyone: ({ id }: IdInput) => httpClient.get<CampaignSms[]>(`${pathOf(id)}/everyone`),
  /** Saves a draft, new or changed, and says what it costs */
  save: ({ id, ...draft }: CampaignDraft) => (id ? httpClient.put<CampaignPrice>(pathOf(id), draft) : httpClient.post<CampaignPrice>("/campaigns", draft)),
  remove: ({ id }: IdInput) => httpClient.remove(pathOf(id)),
  test: ({ id }: IdInput) => httpClient.post<undefined>(`${pathOf(id)}/test`),
  // Every text is checked and written down before the answer, and a big list takes a while
  start: ({ id, maxCost }: StartInput) => httpClient.post<undefined>(`${pathOf(id)}/start`, { maxCost }, 60_000),
  move: ({ id, to }: MoveInput) => httpClient.post<undefined>(`${pathOf(id)}/move`, { to }),
  cancel: ({ id }: IdInput) => httpClient.post<undefined>(`${pathOf(id)}/cancel`),
};
