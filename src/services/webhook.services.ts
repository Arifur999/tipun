import { httpClient } from "@/lib/httpClient";
import type { MissedMessage, NewSecret, Webhook } from "@/types/apikey.types";
import type { AgainInput, WebhookInput } from "@/zod/apikey.validation";
import type { PasswordOnlyInput } from "@/zod/security.validation";

export const webhookService = {
  mine: () => httpClient.get<Webhook | null>("/webhook"),
  save: (form: WebhookInput) => httpClient.put<NewSecret>("/webhook", form),
  changeSecret: (form: PasswordOnlyInput) => httpClient.post<NewSecret>("/webhook/secret", form),
  /** How the customer's server answered, or null when it did not */
  test: () => httpClient.post<{ status: number | null }>("/webhook/test"),
  missed: (page: number) => httpClient.getPage<MissedMessage>("/webhook/missed", { page }),
  again: async (message: AgainInput) => {
    await httpClient.post("/webhook/missed/again", message);
  },
  remove: () => httpClient.remove("/webhook"),
};
