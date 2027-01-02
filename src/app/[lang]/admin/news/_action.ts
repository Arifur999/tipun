"use server";

import { attempt } from "@/lib/action";
import { newsService } from "@/services/news.services";
import { idSchema, type IdInput } from "@/zod/id";
import { newsSchema, type NewsInput } from "@/zod/news.validation";

export const addNewsAction = async (form: NewsInput) => attempt(newsSchema, form, newsService.add);
export const endNewsAction = async (news: IdInput) => attempt(idSchema, news, newsService.end);
