import { httpClient } from "@/lib/httpClient";
import type { NewSecret, Webhook } from "@/types/apikey.types";
import type { WebhookInput } from "@/zod/apikey.validation";

export const webhookService = {
  mine: () => httpClient.get<Webhook | null>("/webhook"),
  save: (form: WebhookInput) => httpClient.put<NewSecret>("/webhook", form),
  changeSecret: () => httpClient.post<NewSecret>("/webhook/secret"),
  /** How the customer's server answered, or null when it did not */
  test: () => httpClient.post<{ status: number | null }>("/webhook/test"),
  remove: () => httpClient.remove("/webhook"),
};
