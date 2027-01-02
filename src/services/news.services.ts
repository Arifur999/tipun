import "server-only";
import type { z } from "@/lib/zod";
import { httpClient } from "@/lib/httpClient";
import type { News, NewsDetail } from "@/types/news.types";
import type { IdInput } from "@/zod/id";
import type { newsSchema } from "@/zod/news.validation";

export const newsService = {
  /** What this person has not closed yet */
  open: () => httpClient.get<News[]>("/news"),
  close: ({ id }: IdInput) => httpClient.post<undefined>(`/news/${id}/close`),

  all: (page: number) => httpClient.getPage<NewsDetail>("/admin/news", { page }),
  add: (form: z.output<typeof newsSchema>) => httpClient.post<undefined>("/admin/news", form),
  end: ({ id }: IdInput) => httpClient.post<undefined>(`/admin/news/${id}/end`),
};
