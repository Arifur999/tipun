import { httpClient } from "@/lib/httpClient";
import type { z } from "@/lib/zod";
import type { AreaOrder } from "@/types/area.types";
import type { AcceptAreaInput, areaSchema } from "@/zod/area.validation";
import type { IdInput } from "@/zod/id";

const pathOf = (id: string) => `/areas/${encodeURIComponent(id)}`;

/** SMS and calls to people in one area */
export const areaService = {
  all: (page: number) => httpClient.getPage<AreaOrder>("/areas", { page }),
  ask: (order: z.output<typeof areaSchema>) => httpClient.post<AreaOrder>("/areas", order),
  accept: ({ id, ...offer }: AcceptAreaInput) => httpClient.post<undefined>(`${pathOf(id)}/accept`, offer),
  cancel: ({ id }: IdInput) => httpClient.post<undefined>(`${pathOf(id)}/cancel`),
};
