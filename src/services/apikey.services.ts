import { httpClient } from "@/lib/httpClient";
import type { z } from "@/lib/zod";
import type { ApiKey, KeyReport, NewKey } from "@/types/apikey.types";
import type { changeKeySchema, createKeySchema, turnKeySchema } from "@/zod/apikey.validation";
import type { IdInput } from "@/zod/id";

const keyPath = (id: string) => `/api-keys/${encodeURIComponent(id)}`;

export const apiKeyService = {
  all: () => httpClient.get<ApiKey[]>("/api-keys"),
  one: (id: string) => httpClient.get<ApiKey>(keyPath(id)),
  report: (id: string) => httpClient.get<KeyReport>(`${keyPath(id)}/report`),
  create: (form: z.output<typeof createKeySchema>) => httpClient.post<NewKey>("/api-keys", form),
  change: async ({ id, ...form }: z.output<typeof changeKeySchema>) => {
    await httpClient.put(keyPath(id), form);
  },
  turn: async ({ id, ...form }: z.output<typeof turnKeySchema>) => {
    await httpClient.post(`${keyPath(id)}/turn`, form);
  },
  remove: ({ id }: IdInput) => httpClient.remove(keyPath(id)),
};
