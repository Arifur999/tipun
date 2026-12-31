import { httpClient } from "@/lib/httpClient";
import type { z } from "@/lib/zod";
import type { Voice, Voices } from "@/types/voice.types";
import type { IdInput } from "@/zod/id";
import type { voiceSchema } from "@/zod/voice.validation";

const pathOf = (id: string) => `/voices/${encodeURIComponent(id)}`;

/** The recordings for calls */
export const voiceService = {
  all: () => httpClient.get<Voices>("/voices"),
  /** The file is the whole request, so the name goes along in the address */
  add: ({ name, file }: z.output<typeof voiceSchema>) => httpClient.post<Voice>(`/voices?${new URLSearchParams({ name })}`, file),
  sound: ({ id }: IdInput) => httpClient.getFile(`${pathOf(id)}/sound`),
  remove: ({ id }: IdInput) => httpClient.remove(pathOf(id)),
};
