import { httpClient } from "@/lib/httpClient";
import type { z } from "@/lib/zod";
import type { Activity, Safety, Warning } from "@/types/security.types";
import type { limitSchema, passwordOnlySchema } from "@/zod/security.validation";

/** What keeps the money of a customer safe: the stop button, the limit for a day and the list of what happened. */
export const safetyService = {
  mine: () => httpClient.get<Safety>("/safety"),
  stop: () => httpClient.post<undefined>("/safety/stop"),
  allow: (form: z.output<typeof passwordOnlySchema>) => httpClient.post<undefined>("/safety/allow", form),
  setLimit: async (form: z.output<typeof limitSchema>) => {
    await httpClient.put("/safety/limit", form);
  },
  warning: () => httpClient.get<Warning>("/safety/warning"),
  activity: (page: number) => httpClient.getPage<Activity>("/safety/activity", { page }),
};
