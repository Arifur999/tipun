import { httpClient } from "@/lib/httpClient";
import type { ReplyPage } from "@/types/campaign.types";
import type { ReplyInput } from "@/zod/campaign.validation";

export const replyService = {
  get: (code: string) => httpClient.get<ReplyPage>(`/replies/${encodeURIComponent(code)}`),
  answer: ({ code, answer }: ReplyInput) => httpClient.post<undefined>(`/replies/${code}`, { answer }),
};
